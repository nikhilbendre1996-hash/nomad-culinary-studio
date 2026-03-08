const fs = require('fs');
const svg = fs.readFileSync('public/images/logo.svg', 'utf8');
const paths = svg.match(/<path[^>]+>/g) || [];
let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

paths.forEach(p => {
    const dMatch = p.match(/d="([^"]+)"/);
    const tfMatch = p.match(/translate\(([^,]+),\s*([^)]+)\)/);
    if (!dMatch) return;
    const d = dMatch[1];
    let tx = 0, ty = 0;
    if (tfMatch) {
        tx = parseFloat(tfMatch[1]);
        ty = parseFloat(tfMatch[2]);
    }

    let cmds = d.split(/(?=[a-zA-Z])/);
    cmds.forEach(cmd => {
        let type = cmd[0];
        let ptNums = cmd.substring(1).match(/-?\d+\.?\d*/g) || [];
        if (type === 'M' || type === 'L' || type === 'T') {
            for (let i = 0; i < ptNums.length; i += 2) {
                let x = parseFloat(ptNums[i]) + tx;
                let y = parseFloat(ptNums[i + 1]) + ty;
                if (x < minX) minX = x; if (x > maxX) maxX = x;
                if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
        } else if (type === 'C') {
            for (let i = 0; i < ptNums.length; i += 6) {
                let x = parseFloat(ptNums[i + 4]) + tx;
                let y = parseFloat(ptNums[i + 5]) + ty;
                if (x < minX) minX = x; if (x > maxX) maxX = x;
                if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
        }
    });
});
console.log({ minX, minY, maxX, maxY });
