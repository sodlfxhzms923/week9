const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../index');
const { version } = require('../package.json');

test('Server response test', async () => {
    const server = app.listen(0);

    try {
        const port = server.address().port;
        const response = await fetch(`http://localhost:${port}`);
        const data = await response.json();

        assert.equal(response.status, 200);
        assert.equal(data.status, 'running');
        assert.equal(data.version, version);
    } finally {
        server.close();
    }
});
