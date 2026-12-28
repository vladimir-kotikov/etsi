var assert = require('assert');
var parser = require('../lib/ETSParser');

parser.parse(__dirname + '/tasks.txt').then(function (tasks) {
    assert.strictEqual(tasks.length, 1);
    assert.strictEqual(tasks[0].line.trim(), 'Update windows@4.3.0 for dev@example.com');
    assert.strictEqual(tasks[0].project, 'Tools. Windows');
    assert.strictEqual(tasks[0].urgent, true);
    assert.strictEqual(tasks[0].done.getFullYear(), 2015);
}).done();
