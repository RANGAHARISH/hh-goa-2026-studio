const fs = require('fs');

['boardingpass.svg', 'profile_frame.svg', 'vip_builder_pass.svg'].forEach(f => {
  const content = fs.readFileSync('public/templates/' + f, 'utf8');
  console.log('=== FILE:', f, '===');
  
  // Count path tags, g tags, etc.
  const paths = (content.match(/<path/g) || []).length;
  const gs = (content.match(/<g/g) || []).length;
  const rects = (content.match(/<rect/g) || []).length;
  const circles = (content.match(/<circle/g) || []).length;
  console.log({ paths, gs, rects, circles });
});
