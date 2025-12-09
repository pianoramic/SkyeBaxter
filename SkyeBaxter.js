let photo_is_front = true;

function switchPhotos() {
	const photo = document.getElementById("skye_photo");
	const logo = document.getElementById("skye_icon");

	if (photo_is_front == true) {
		photo.style.animation = "spin_front .75s forwards";
		logo.style.animation = "spin_back .75s forwards";
		photo_is_front = false;
	}
	else {
		logo.style.animation = "spin_front .75s forwards";
		photo.style.animation = "spin_back .75s forwards";
		photo_is_front = true;
	}
}

function dropDown() {
	const menu = document.getElementById("dropdown_menu");
	if (menu.style.display == "flex") {
		menu.style.display = "none";
	}
	else {
		menu.style.display = "flex"
	};
}
let lastIsolatedId = null;
function isolate(item) {
	lastIsolatedId = item;
	const focused = document.getElementById(item);
	const overlay = document.getElementById("darken");
	focused.style.position = "fixed";
	focused.style.top = '50%';
	focused.style.left = '50%';
	focused.style.zIndex = "2";
	focused.style.transform = " translate(-50%,-50%)scale(1.3)";
	overlay.style.visibility = "visible";
	overlay.style.opacity = "50%";
}

function goBack(item) {
	const focused = document.getElementById(item);
	const overlay = document.getElementById("darken");
	focused.style.position = "relative";
	focused.style.top = '100px';
	focused.style.left = '0';
	focused.style.zIndex = "0";
	focused.style.transform = " translate(0,0)scale(1)";
	overlay.style.visibility = "hidden";
	overlay.style.opacity = "0%";

}


function goBackArt(item) {
	const targetId = item || lastIsolatedId;
	if (!targetId) return;
	const focused = document.getElementById(item);
	const overlay = document.getElementById("darken");
	focused.style.position = "relative";
	focused.style.top = '0';
	focused.style.left = '0';
	focused.style.zIndex = "0";
	focused.style.transform = " translate(0,0)scale(1)";
	overlay.style.visibility = "hidden";
	overlay.style.opacity = "0%";

}

//close dropdown when clicked outside
window.onclick = function (event) {
	if (!event.target.closest('#dropdown_menu') && !event.target.closest('#dropdown_symbol')) {
		const menu = document.getElementById("dropdown_menu");
		menu.style.display = "none";
	}
}


function checkDropdownVisibility() {
	const menu = document.getElementById("dropdown_menu");
	const symbol = document.getElementById("dropdown_symbol");

	const symbolVisible = window.getComputedStyle(symbol).visibility !== 'hidden';

	if (!symbolVisible) {
		menu.style.display = "none";
	}
}

// Check whenever the window resizes
window.addEventListener('resize', checkDropdownVisibility);
checkDropdownVisibility();
