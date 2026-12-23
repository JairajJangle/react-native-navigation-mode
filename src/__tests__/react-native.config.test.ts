/**
 * @jest-environment node
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const packageRoot = path.resolve(__dirname, '../..');

describe('react-native.config.js', () => {
  // `ios: null` keeps the library out of iOS autolinking, so an app that uses
  // Swift Package Manager does not look for a Package.swift in it.
  // Android has no entry, so its autolinking keeps the defaults.
  it('turns off autolinking for iOS only', () => {
    expect(require('../../react-native.config.js')).toEqual({
      dependency: { platforms: { ios: null } },
    });
  });

  it('is in the npm package, next to the files existing Pods projects use', () => {
    const output = execFileSync(
      'npm',
      ['pack', '--dry-run', '--json', '--ignore-scripts'],
      { cwd: packageRoot, encoding: 'utf8' }
    );
    const [tarball] = Object.values(JSON.parse(output)) as [
      { files: { path: string }[] },
    ];

    expect(tarball.files.map((file) => file.path)).toEqual(
      expect.arrayContaining([
        'react-native.config.js',
        'NavigationMode.podspec',
        'ios/NavigationMode.h',
      ])
    );
  }, 30000);
});
