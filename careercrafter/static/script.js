document.addEventListener('DOMContentLoaded', (event) => {
  var modal = document.getElementById("instructionModal");
  var link = document.getElementById("testNowLink");
  var span = document.getElementsByClassName("close-button")[0];

  link.onclick = function(event) {
      event.preventDefault();
      modal.style.display = "block";
  }

  span.onclick = function() {
      modal.style.display = "none";
  }

  window.onclick = function(event) {
      if (event.target == modal) {
          modal.style.display = "none";
      }
  }
});

var volumeSliders = document.querySelectorAll(".volume-slider");
var para = document.querySelectorAll(".para");
var currentGroup = 1;

function scrollToNextQuestion(currentIndex) {
  const nextIndex = currentIndex + 1;
  if (nextIndex < volumeSliders.length) {
    const nextQuestionBox = volumeSliders[nextIndex].closest('.q-box');
    nextQuestionBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function updateSliderStyleAndText(slider, index, currentGroup) {
  var colors = ["darkgreen", "green", "lightgreen", "blue", "coral", "orangered", "red"];
  var texts = ["Strongly Agree", "Agree", "Slightly Agree", "Neutral", "Slightly Disagree", "Disagree", "Strongly Disagree"];
  var value = slider.value;
  var colorIndex = Math.min(Math.floor(value / 14), 6);
  slider.style.background = colors[colorIndex];
  para[index].innerHTML = texts[colorIndex];
  para[index].style.color = colors[colorIndex];

  var currentGroupSliders = Array.from(volumeSliders).slice((currentGroup - 1) * 10, currentGroup * 10);
  var allInteracted = currentGroupSliders.every(slider => parseInt(slider.value) !== 50);

  nextButton.disabled = !allInteracted;

  var allSlidersInteracted = Array.from(volumeSliders).every(slider => parseInt(slider.value) !== 50);

  submitButton.disabled = !allSlidersInteracted;
}

volumeSliders.forEach(function(slider, index) {
  slider.oninput = function() {
    updateSliderStyleAndText(this, index, currentGroup);
    scrollToNextQuestion(index);
  };
});
document.addEventListener('DOMContentLoaded', function() {
  const groups = document.querySelectorAll('.group');
  const nextButton = document.getElementById('nextButton');
  const backButton = document.getElementById('backButton');
  const submitButton = document.getElementById('submitButton');
  
  function showGroup(group) {
    groups.forEach((grp, index) => {
      if (index === group - 1) {
        grp.style.display = 'block';
      } else {
        grp.style.display = 'none';
      }
    });
        backButton.disabled = group === 1;
        nextButton.disabled = true;
        nextButton.style.display = group < groups.length ? 'block' : 'none';
        submitButton.style.display = group === groups.length ? 'block' : 'none';
      }

      showGroup(currentGroup);

      nextButton.addEventListener('click', function() {
        currentGroup++;
        showGroup(currentGroup);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      backButton.addEventListener('click', function() {
        currentGroup--;
        showGroup(currentGroup);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      submitButton.disabled = true;
    });


