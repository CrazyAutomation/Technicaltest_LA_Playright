module.exports = {
  default: {
    paths: ['src/features/**/*.feature'],
    require: ['src/steps/**/*.ts', 'src/hooks/**/*.ts', 'src/support/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:test-results/cucumber-report.html',
      'json:test-results/cucumber-report.json',
      'junit:test-results/cucumber-report.xml'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    }
  }
};
