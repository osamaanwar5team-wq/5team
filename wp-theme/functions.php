<?php
/**
 * 5 Team Theme functions and definitions
 */

function five_team_enqueue_scripts() {
    $theme_dir = get_template_directory();
    $theme_uri = get_template_directory_uri();
    
    // The dist/public/assets path where Vite outputs the built files
    $assets_dir = $theme_dir . '/dist/public/assets';
    $assets_uri = $theme_uri . '/dist/public/assets';

    if (is_dir($assets_dir)) {
        // Enqueue the CSS
        $css_files = glob($assets_dir . '/*.css');
        if (!empty($css_files)) {
            $css_file = basename($css_files[0]);
            wp_enqueue_style('five-team-style', $assets_uri . '/' . $css_file, array(), null);
        }

        // Enqueue the JS
        $js_files = glob($assets_dir . '/*.js');
        if (!empty($js_files)) {
            foreach ($js_files as $js_path) {
                $js_file = basename($js_path);
                // Register script to add type="module"
                wp_enqueue_script('five-team-script-' . md5($js_file), $assets_uri . '/' . $js_file, array(), null, true);
            }
        }
    }
}
add_action('wp_enqueue_scripts', 'five_team_enqueue_scripts');

// Add type="module" to JS script tags
function five_team_add_module_type($tag, $handle, $src) {
    if (strpos($handle, 'five-team-script-') !== false) {
        return '<script type="module" src="' . esc_url($src) . '"></script>';
    }
    return $tag;
}
add_filter('script_loader_tag', 'five_team_add_module_type', 10, 3);
