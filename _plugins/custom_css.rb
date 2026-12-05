# Adds assets/css/custom.css to every page, after the theme's own styles,
# so site-specific colors and tweaks live in one small file.
Jekyll::Hooks.register [:pages, :documents], :post_render do |doc|
  next unless doc.output_ext == ".html"
  next unless doc.output && doc.output.include?("</head>")

  href = "#{doc.site.config['baseurl']}/assets/css/custom.css?v=#{doc.site.time.to_i}"
  doc.output = doc.output.sub("</head>", %(<link rel="stylesheet" href="#{href}">\n</head>))
end
