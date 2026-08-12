const fs = require('fs');

['boardingpass.svg', 'profile_frame.svg', 'vip_builder_pass.svg'].forEach(f => {
  const content = fs.readFileSync('public/templates/' + f, 'utf8');
  console.log('=== FILE:', f, '===');
  const viewBoxMatch = content.match(/viewBox=["']([^"']+)["']/i);
  const widthMatch = content.match(/width=["']([^"']+)["']/i);
  const heightMatch = content.match(/height=["']([^"']+)["']/i);
  console.log('width:', widthMatch ? widthMatch[1] : 'none');
  console.log('height:', heightMatch ? heightMatch[1] : 'none');
  console.log('viewBox:', viewBoxMatch ? viewBoxMatch[1] : 'none');

  const clipPaths = content.match(/<clipPath[^>]*>[\s\S]*?<\/clipPath>/gi) || [];
  console.log('clipPaths count:', clipPaths.length);
  clipPaths.forEach(c => console.log('  ', c.slice(0, 150)));

  const masks = content.match(/<mask[^>]*>[\s\S]*?<\/mask>/gi) || [];
  console.log('masks count:', masks.length);

  const ids = content.match(/id=["']([^"']+)["']/gi) || [];
  console.log('IDs count:', ids.length, ids.slice(0, 15));
});
