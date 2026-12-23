# Sphinx configuration: https://www.sphinx-doc.org/en/master/usage/configuration.html

project = 'David Vázquez'
author = 'David Vázquez'
copyright = '2025-2026, David Vázquez'

extensions = ['sphinx_design']
exclude_patterns = ['_build', 'cv', 'Thumbs.db', '.DS_Store']

html_theme = 'shibuya'
html_title = 'David Vázquez'
html_static_path = ['_static']
html_css_files = ['css/custom.css']
html_show_sourcelink = False
html_copy_source = False

html_theme_options = {
    'accent_color': 'indigo',
    'github_url': 'https://github.com/Deivideich',
    'linkedin_url': 'https://www.linkedin.com/in/divl',
    'nav_links': [
        {'title': 'Projects', 'url': 'projects/index'},
        {'title': 'Publications', 'url': 'publications'},
        {'title': 'CV', 'url': 'cv_page'},
    ],
}
