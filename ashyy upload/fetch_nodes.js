const https = require('https');

https.get('https://lavalink-list.vercel.app/api/v1/nodes', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const nodes = JSON.parse(data);
            const v4Nodes = nodes.filter(n => n.restVersion === 'v4' && n.status === 'online');
            console.log(JSON.stringify(v4Nodes.slice(0, 3), null, 2));
        } catch (e) {
            console.log('Error parsing JSON');
        }
    });
}).on('error', err => console.error(err));
