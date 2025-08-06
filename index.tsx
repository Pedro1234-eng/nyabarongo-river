/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Tour data for the Nyabarongo River virtual tour.
const tourData = [
  {
    location: 'Nyungwe Forest National Park, Rwanda',
    description:
      'Our journey begins at the source of the Nyabarongo, deep within the ancient Nyungwe Forest. This montane rainforest is one of the oldest in Africa and a crucial watershed for Rwanda.',
    title: 'The Source: Nyungwe Forest',
  },
  {
    location: 'Mwogo River, Southern Province, Rwanda',
    description:
      "From Nyungwe, the river is initially called the Mwogo. It flows through lush valleys, gathering strength and volume as it carves its path through Rwanda's 'Land of a Thousand Hills'.",
    title: 'The Mwogo Tributary',
  },
  {
    location: 'Kigali, Rwanda',
    description:
      "The river flows along the western edge of Kigali, Rwanda's vibrant capital. Here, it witnesses the intersection of urban life and natural ecosystems, providing water and resources to the city.",
    title: 'Passing the Capital: Kigali',
  },
  {
    location: 'Nyabarongo Wetlands, Rwanda',
    description:
      'Downstream from Kigali, the river creates the vast Nyabarongo wetlands. This crucial ecosystem is a biodiversity hotspot, teeming with birdlife like the endangered Malagasy pond heron.',
    title: 'The Nyabarongo Wetlands',
  },
  {
    location: 'Confluence of Nyabarongo and Akanyaru Rivers, Rwanda',
    description:
      'Here, the Nyabarongo merges with the Akanyaru River from Burundi. This confluence significantly increases its size, marking a major point in its journey eastward.',
    title: 'The Confluence',
  },
  {
    location: 'Rusumo Falls, Rwanda-Tanzania Border',
    description:
      'After joining the Akanyaru, the river becomes the Akagera. It thunders over Rusumo Falls at the border with Tanzania, a site of historical significance and breathtaking power.',
    title: 'Becoming the Akagera: Rusumo Falls',
  },
  {
    location: 'Akagera National Park, Rwanda',
    description:
      "Our tour concludes as the Akagera River flows into Akagera National Park, feeding Lake Ihema. This vast savanna park is home to the 'big five' and showcases the river's final, life-giving role in Rwanda.",
    title: 'Final Destination: Akagera National Park',
  },
];

// DOM Elements
const captionDiv = document.querySelector('#caption') as HTMLDivElement;
const frame = document.querySelector('#embed-map') as HTMLIFrameElement;
const tourControlsDiv = document.querySelector(
  '#tour-controls',
) as HTMLDivElement;
const tourProgressP = document.querySelector(
  '#tour-progress',
) as HTMLParagraphElement;
const tourTitleH1 = document.querySelector('#tour-title') as HTMLHeadingElement;

// State
let currentStopIndex = -1;

// Buttons
let prevButton: HTMLButtonElement;
let nextButton: HTMLButtonElement;
let startButton: HTMLButtonElement;

function renderMap(location: string) {
  // This key is for demonstration purposes.
  // In a real application, secure your API key.
  const API_KEY = 'AIzaSyC4WK3O4Qkdo-_fXGIK-FzMt7cVwHZJfvI';
  frame.src = `https://www.google.com/maps/embed/v1/place?key=${API_KEY}&q=${location}`;
}

function updateUI() {
  if (currentStopIndex === -1) {
    // Pre-tour state
    tourTitleH1.textContent = 'Nyabarongo River Virtual Tour';
    tourProgressP.textContent = `A ${tourData.length}-stop journey.`;
    captionDiv.classList.add('hidden');
    renderMap('Rwanda');

    startButton.classList.remove('hidden');
    prevButton.classList.add('hidden');
    nextButton.classList.add('hidden');
    return;
  }

  // Tour is active
  const isTourEnded = currentStopIndex >= tourData.length - 1;
  const currentStop = tourData[currentStopIndex];

  // Update content
  renderMap(currentStop.location);
  captionDiv.textContent = currentStop.description;
  captionDiv.classList.remove('hidden');
  tourTitleH1.textContent = currentStop.title;
  tourProgressP.textContent = `Stop ${currentStopIndex + 1} of ${
    tourData.length
  }`;

  // Update buttons
  startButton.classList.add('hidden');
  prevButton.classList.toggle('hidden', currentStopIndex === 0);
  nextButton.classList.remove('hidden');
  nextButton.textContent = isTourEnded ? 'Restart Tour' : 'Next Stop';
}

function startTour() {
  currentStopIndex = 0;
  updateUI();
}

function nextStop() {
  if (currentStopIndex >= tourData.length - 1) {
    // Restart case
    currentStopIndex = -1;
  } else {
    currentStopIndex++;
  }
  updateUI();
}

function prevStop() {
  if (currentStopIndex > 0) {
    currentStopIndex--;
    updateUI();
  }
}

async function main() {
  // Set theme based on user preference
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    document.documentElement.removeAttribute('data-theme'); // Use default (dark)
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  // Create and append buttons
  startButton = document.createElement('button');
  startButton.textContent = 'Start Tour';
  startButton.addEventListener('click', startTour);

  prevButton = document.createElement('button');
  prevButton.textContent = 'Previous Stop';
  prevButton.addEventListener('click', prevStop);

  nextButton = document.createElement('button');
  nextButton.textContent = 'Next Stop';
  nextButton.addEventListener('click', nextStop);

  tourControlsDiv.append(prevButton, startButton, nextButton);

  // Set initial UI state
  updateUI();
}

main();
