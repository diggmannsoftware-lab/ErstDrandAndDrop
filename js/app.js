// select the drops element
const alldrops = document.querySelectorAll('.drops');

// attach the dragstart event handler to each drop element
alldrops.forEach(thisdrop => {
	thisdrop.addEventListener('dragstart', dragStart);
	thisdrop.addEventListener('dragend', dragEnd);
	var z =getRndInteger(1,3);
    thisdrop.style.order = z;
 });

function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}

// handle the dragstart

function dragStart(e) {
   e.dataTransfer.setData("text", e.target.id);
	// e.target.style.opacity = "0.3";
	//e.target.classList.add('hide')
}
function dragEnd(e){
	// e.target.style.opacity = "1";
	//e.target.classList.remove('hide');
}


const alltargets = document.querySelectorAll('.targets');

alltargets.forEach(thistarget => {
    thistarget.addEventListener('dragenter', dragEnter)
    thistarget.addEventListener('dragover', dragOver);
    thistarget.addEventListener('dragleave', dragLeave);
    thistarget.addEventListener('drop', drop);
});

function dragEnter(e) {
    e.preventDefault();
    e.target.classList.add('drag-over');
}

function dragOver(e) {
    e.preventDefault();
    e.target.classList.add('drag-over');
}

function dragLeave(e) {
    e.target.classList.remove('drag-over');
}

function drop(e) {
	e.target.classList.remove('drag-over');
	//e.preventDefault();
	if (e.target.className=="targets"){
		
		let targetId=e.target.id.slice(6);
		// get the draggable 
    	const dropId = e.dataTransfer.getData('text/plain');
    	const draggable = document.getElementById(dropId);
		
		if (targetId==dropId.slice(4)){
			
			e.target.appendChild(draggable);
		}
		
	}
	
	/*if (e.target.className=="targets"){
		// get the draggable 
    	const id = e.dataTransfer.getData('text/plain');
    	const draggable = document.getElementById(id);
		alert(id+" on "+e.target.id);
		// add it to the drop target
    	e.target.appendChild(draggable);
		e.target.removeEventListener("drop",drop);
		e.target.removeEventListener("dragenter",dragEnter);
		e.target.removeEventListener("dragover",dragOver);
		e.target.removeEventListener("dragleave",dragLeave);
		// display the draggable element
    	//draggable.classList.remove('hide');
	}*/
	
	
}