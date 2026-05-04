const fs = require('fs');
// Let's create an HTML file that shows the mockup and the mask overlay to see if it matches.
const html = `
<!DOCTYPE html>
<html>
<body style="margin:0; background:#333;">
  <div style="position:relative; width:1030px; height:2108px; border:1px solid red; margin:20px;">
    <img src="mockup.png" style="position:absolute; width:100%; height:100%; opacity:0.5; z-index:2;">
    <div style="position:absolute; background:lime; opacity:0.5; z-index:1;
      left:55.5px; top:55.5px; width:919px; height:1997px; border-radius:136px;">
    </div>
  </div>
</body>
</html>
`;
fs.writeFileSync('public/test-overlay.html', html);
