<?php
/**
 * Plugin Name: RP Site Novo
 * Description: Coloca no ar o site novo da RP Renovations. Ativar = site novo. Desativar = volta o site antigo. O formulário continua sendo recebido pelo Elementor.
 * Version: 1.1.0
 * Requires PHP: 7.4
 * Author: RP Renovations and Services LLC
 */
if (!defined('ABSPATH')) { exit; }

const RP_NOVO_VER   = '1.1.0';
const RP_NOVO_MARK  = '<meta name="rp-site" content="novo">';
const RP_NOVO_BLOCK = '/^# BEGIN RP NOVO SITE.*?^# END RP NOVO SITE[^\n]*\n?/ms';
const RP_NOVO_MOVED = ['portfolio' => 'projects', 'kitchen-remodeling' => 'kitchen-renovations', 'bathroom-remodeling' => 'bathroom-renovations', 'flooring' => 'services', 'outdoor-pavers' => 'outdoor-renovation', 'guides-costs' => 'blog'];
/* requests that belong to the WordPress editor, never to the public site */
const RP_NOVO_WPQ_HOME = 'p|page_id|post_type|preview|preview_id|elementor-preview|elementor_library|rest_route|customize_changeset_uuid|wc-ajax';
const RP_NOVO_WPQ_PAGE = 'preview|preview_id|elementor-preview|customize_changeset_uuid';

function rp_novo_slugs() {
    $s = [];
    foreach (glob(__DIR__ . '/site/*/index.html') ?: [] as $f) { $s[] = basename(dirname($f)); }
    return $s;
}

/* ---------- way 1: server rules (static files, fastest) ---------- */
function rp_novo_rules() {
    $base = '/' . ltrim(str_replace(wp_normalize_path(ABSPATH), '', wp_normalize_path(__DIR__)), '/') . '/site';
    $s = implode('|', array_map('preg_quote', rp_novo_slugs()));
    $r = ['# BEGIN RP NOVO SITE', '# Escrito pelo plugin "RP Site Novo". Desative o plugin para voltar ao site antigo.', '<IfModule mod_rewrite.c>', 'RewriteEngine On', 'RewriteBase /',
        'RewriteCond %{HTTP_HOST} ^www\.(.+)$ [NC]', 'RewriteCond %{REQUEST_URI} !^/wp- [NC]', 'RewriteCond %{REQUEST_METHOD} =GET', 'RewriteRule ^(.*)$ https://%1/$1 [R=301,L]',
        'RewriteCond %{QUERY_STRING} !(^|&)(' . RP_NOVO_WPQ_HOME . ')= [NC]', "RewriteRule ^$ $base/index.html [L]",
        'RewriteCond %{QUERY_STRING} !(^|&)(' . RP_NOVO_WPQ_PAGE . ')= [NC]', "RewriteRule ^($s)/$ $base/\$1/index.html [L]",
        "RewriteRule ^($s)$ /\$1/ [R=301,L]", "RewriteRule ^(sitemap\\.xml|llms\\.txt)$ $base/\$1 [L]"];
    foreach (RP_NOVO_MOVED as $a => $b) { $r[] = "RewriteRule ^$a/?$ /$b/ [R=301,L]"; }
    return implode("\n", array_merge($r, ['</IfModule>', '# END RP NOVO SITE'])) . "\n";
}
function rp_novo_write($block) {
    $f = ABSPATH . '.htaccess';
    $old = is_readable($f) ? file_get_contents($f) : '';
    if ($old === false || (file_exists($f) ? !is_writable($f) : !is_writable(ABSPATH))) { return false; }
    $new = $block . ltrim(preg_replace(RP_NOVO_BLOCK, '', $old), "\n");
    if ($new === $old) { return true; }
    if ($old !== '' && !file_exists(ABSPATH . '.htaccess-antes-do-site-novo')) { @copy($f, ABSPATH . '.htaccess-antes-do-site-novo'); }
    if (file_put_contents($f, $new, LOCK_EX) === strlen($new)) { return true; }
    file_put_contents($f, $old, LOCK_EX);
    return false;
}
/* 'rapido' = new site from the server rules, 'plugin' = new site from PHP, 'antigo' = old site, 'erro' = could not look */
function rp_novo_look($path, $bust = true) {
    $r = wp_remote_get(home_url($path) . ($bust ? '?rpcheck=' . wp_rand() : ''), ['timeout' => 12, 'sslverify' => false, 'redirection' => 2]);
    if (is_wp_error($r) || wp_remote_retrieve_response_code($r) !== 200) { return 'erro'; }
    if (strpos(wp_remote_retrieve_body($r), RP_NOVO_MARK) === false) { return 'antigo'; }
    return wp_remote_retrieve_header($r, 'x-rp-site') ? 'plugin' : 'rapido';
}
function rp_novo_purge() {
    do_action('litespeed_purge_all');
    if (!defined('LSCWP_V') && !headers_sent()) { header('X-LiteSpeed-Purge: *'); }
    wp_cache_flush();
}
/* Write the rules, prove they work on this server, and take them out again if they do not. */
function rp_novo_on() {
    update_option('rp_novo_ver', RP_NOVO_VER, false);   // first, so a failure here is not repeated on every admin page
    $why = '';
    if (!rp_novo_write(rp_novo_rules())) { $why = 'o servidor não deixou alterar o .htaccess'; }
    else {
        for ($i = 0; $i < 4; $i++) {                    // some hosts take a few seconds to read a new .htaccess
            if ($i) { sleep(2); }
            $home = rp_novo_look('/');
            if ($home === 'rapido' || $home === 'erro') { break; }
        }
        $in = $home === 'rapido' ? rp_novo_look('/contact/') : '-';
        if ($in !== 'rapido') { rp_novo_write(''); $why = "as regras não funcionaram neste servidor (home: $home, contact: $in)"; }
    }
    update_option('rp_novo_why', $why, false);
    set_transient('rp_novo_after', 1, 600);
    rp_novo_purge();
}
register_activation_hook(__FILE__, 'rp_novo_on');
register_deactivation_hook(__FILE__, function () { rp_novo_write(''); delete_transient('rp_novo_after'); delete_option('rp_novo_ver'); delete_option('rp_novo_why'); rp_novo_purge(); });
/* Sending a newer zip over this one does not run the activation step, so run it on the next admin page. */
add_action('admin_init', function () {
    if (!wp_doing_ajax() && current_user_can('activate_plugins') && get_option('rp_novo_ver') !== RP_NOVO_VER) { rp_novo_on(); }
});

/* ---------- way 2: PHP (used only when the server rules are not in place) ---------- */
function rp_novo_send($file, $code = 200, $type = 'text/html; charset=UTF-8') {
    status_header($code);
    header('Content-Type: ' . $type);
    header('Cache-Control: no-cache');
    header('X-LiteSpeed-Cache-Control: no-cache');
    header('X-RP-Site: plugin');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') { readfile($file); }
    exit;
}
add_action('plugins_loaded', function () {
    if (is_admin() || wp_doing_ajax() || wp_doing_cron() || (defined('WP_CLI') && WP_CLI) || !in_array($_SERVER['REQUEST_METHOD'] ?? '', ['GET', 'HEAD'], true)) { return; }
    $path = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    $slug = trim($path, '/');
    $wpq = '/(^|&)(' . ($slug === '' ? RP_NOVO_WPQ_HOME : RP_NOVO_WPQ_PAGE) . ')=/i';
    if (preg_match($wpq, $_SERVER['QUERY_STRING'] ?? '')) { return; }
    $site = __DIR__ . '/site/';
    if ($slug === 'sitemap.xml') { rp_novo_send($site . $slug, 200, 'application/xml; charset=UTF-8'); }
    if ($slug === 'llms.txt') { rp_novo_send($site . $slug, 200, 'text/plain; charset=UTF-8'); }
    $to = RP_NOVO_MOVED[$slug] ?? null;
    $known = $slug === '' || in_array($slug, rp_novo_slugs(), true);
    if (!$to && !$known) { return; }
    $www = stripos($_SERVER['HTTP_HOST'] ?? '', 'www.') === 0 && stripos((string) parse_url(home_url(), PHP_URL_HOST), 'www.') !== 0;
    if ($to || $www || ($slug !== '' && substr($path, -1) !== '/')) {
        header('Location: ' . home_url('/' . ($to ?: $slug) . (($to ?: $slug) === '' ? '' : '/')), true, 301);
        exit;
    }
    rp_novo_send($site . ($slug === '' ? '' : $slug . '/') . 'index.html');
}, 0);

/* Leftover WordPress pages still carry the old footer, so visitors get the new 404 or the new blog. */
add_action('template_redirect', function () {
    if (is_user_logged_in() && current_user_can('edit_posts')) { return; }
    if (is_404()) {
        if (!defined('LITESPEED_NO_OPTM')) { define('LITESPEED_NO_OPTM', true); }
        do_action('litespeed_control_set_nocache', 'rp-site-novo');
        rp_novo_send(__DIR__ . '/site/404.html', 404);
    }
    if (is_feed()) { return; }
    if (is_archive() || is_search() || is_attachment()) { wp_safe_redirect(home_url('/blog/'), 302); exit; }
}, 0);

/* ---------- admin: says plainly whether the new site is live ---------- */
add_action('admin_menu', function () { add_management_page('RP Site Novo', 'RP Site Novo', 'activate_plugins', 'rp-site-novo', 'rp_novo_page'); });
add_filter('plugin_action_links_' . plugin_basename(__FILE__), function ($l) { array_unshift($l, '<a href="' . esc_url(admin_url('tools.php?page=rp-site-novo')) . '">Conferir</a>'); return $l; });
add_action('admin_notices', function () {
    if (!get_transient('rp_novo_after') || !current_user_can('activate_plugins') || ($_GET['page'] ?? '') === 'rp-site-novo') { return; }
    delete_transient('rp_novo_after');
    rp_novo_purge();
    echo '<div class="notice notice-info"><p><strong>RP Site Novo ativado.</strong> <a href="' . esc_url(admin_url('tools.php?page=rp-site-novo')) . '">Conferir se já está no ar</a></p></div>';
});
function rp_novo_page() {
    if (!current_user_can('activate_plugins')) { return; }
    if (isset($_POST['rp_again']) && check_admin_referer('rp_novo_again')) { rp_novo_on(); }
    delete_transient('rp_novo_after');
    $rows = '';
    $ok = true;
    foreach (['/' => 'Página inicial', '/contact/' => 'Contact', '/services/' => 'Services', '/tampa/' => 'Tampa'] as $p => $n) {
        $s = rp_novo_look($p, false);
        $ok = $ok && in_array($s, ['rapido', 'plugin'], true);
        $rows .= '<tr><td>' . esc_html($n) . '</td><td>' . ['rapido' => '✅ site novo', 'plugin' => '✅ site novo (servido pelo plugin)', 'antigo' => '❌ ainda o site antigo: limpe o cache', 'erro' => '⚠️ o servidor não deixou conferir daqui: abra numa janela anônima'][$s] . '</td></tr>';
    }
    echo '<div class="wrap"><h1>RP Site Novo</h1><p style="font-size:16px"><strong>' . ($ok ? 'O site novo está no ar.' : 'Ainda não confirmado em todas as páginas.') . '</strong></p><table class="widefat striped" style="max-width:640px"><tbody>' . $rows . '</tbody></table><p>Versão ' . esc_html(RP_NOVO_VER) . '. ' . (get_option('rp_novo_why') ? 'Modo reserva: ' . esc_html(get_option('rp_novo_why')) . '. O site funciona normalmente, só responde um pouco mais devagar.' : 'Modo rápido.') . '</p><form method="post" style="margin-top:16px">';
    wp_nonce_field('rp_novo_again');
    echo '<button class="button button-primary" name="rp_again" value="1">Limpar o cache e conferir de novo</button></form><p>Para voltar ao site antigo: Plugins → RP Site Novo → Desativar.</p></div>';
}
