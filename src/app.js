import { getRandomColor } from './utils';

export default function initApp() {
	const colorChangeButton = document.createElement('button');
	colorChangeButton.textContent = 'Изменить цвет страницы';
	colorChangeButton.className = 'button';

	document.body.append(colorChangeButton);
	colorChangeButton.addEventListener('click', () => {
		document.body.style.backgroundColor = getRandomColor();
	});
}
