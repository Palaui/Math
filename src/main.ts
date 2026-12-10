import packageInfo from '../package.json';

const root = document.querySelector<HTMLDivElement>('#app');

if (root) {
  const title = document.createElement('h1');
  title.textContent = 'Math';
  const version = document.createElement('div');
  version.className = 'version';
  version.textContent = `${packageInfo.phase} ${packageInfo.version}`;
  root.append(title, version);
}
