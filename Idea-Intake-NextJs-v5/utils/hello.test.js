const { greet } = require('./hello');

test('greet function should return a greeting message', () => {
	expect(greet('World')).toBe('Hello, World!');
});