import type { ColabUrl, Weekend } from '../types';
import { COURSE } from './course';

/**
 * Single source of truth for the content of the four weekends: one object per
 * weekend, with a Friday and a Saturday agenda, its materials and its coding
 * exercises. The calendar and its export follow from it.
 *
 * WHERE THE SCHEDULE COMES FROM
 * - Dates, hours and rooms: the course unit's entry in the ETH course catalogue,
 *   273-0003-00L, spring semester 2027, read on 25 December 2026. Friday 08:15 to
 *   17:00, Saturday 08:15 to 13:00; weekend 1 in LFO C 13, weekends 2 to 4 in
 *   HG D 7.1. The spreadsheet's 08:00 is 08:15 here.
 * - Sessions: the Syllabus tab of the BMAI FS27 master spreadsheet, read on
 *   25 December 2026, weekend 2 again on 26 December, weekend 1 on 28 December 2026.
 * - Breaks: the times of the spreadsheet, in weekends 1 and 2 its places too.
 *   In the others the places are left out until the programme office names them.
 * - Titles, themes and summaries of the weekends: those of autumn 2026. Weekends 1
 *   and 2 have a theme and a summary of their own, after their new sessions.
 *
 * ONE CHIP PER VISUALIZATION (Carlos, 30 December 2026)
 * - In the `links` of the row of its topic and nowhere else: not on the CX row of
 *   its notebook, not as the `reference` of an exercise, not in `resources`.
 * - A live coding session inside a page is the material of its row, like a
 *   notebook: one chip, to its own place in the page.
 */

/**
 * Name of a public repository in this iteration's GitHub organisation, e.g.
 * 'w2-cx-public'. A typo is a dead link at runtime, not a build error, so paste
 * names, do not type them.
 */
export type PublicRepo = string;

/** Direct file link into a public repo. GitHub serves it as plain content. */
export const raw = (repo: PublicRepo, path: string): string =>
  `https://raw.githubusercontent.com/${COURSE.org}/${repo}/main/${path}`;

/** Notebook in a public repo, opened in Google Colab. */
export const colab = (repo: PublicRepo, path: string, branch = 'main'): ColabUrl =>
  `https://colab.research.google.com/github/${COURSE.org}/${repo}/blob/${branch}/${path}`;

/** File shown in GitHub's own viewer. */
export const github = (repo: PublicRepo, path: string): string =>
  `https://github.com/${COURSE.org}/${repo}/blob/main/${path}`;

/**
 * Placeholder for material that is not uploaded yet. Renders greyed out as
 * "Soon" instead of a link.
 */
export const SOON = '#';

/**
 * Files this site serves itself, from public/. Decks and visualizations are
 * built in private repositories, so the site carries copies of them, and the
 * browser saves a file of the same origin instead of opening it. BASE_URL keeps
 * the links right under the /BMAI-PAGE/ subpath.
 */
const served = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

/** A lecture deck, public/slides/we<n>/<file>. */
export const deck = (n: number, file: string): string => served(`slides/we${n}/${file}`);

/** A visualization, the folder public/viz/we<n>/<name>/. */
export const viz = (n: number, name: string, page = 'index.html'): string =>
  served(`viz/we${n}/${name}/${page}`);

/** A how-to page or PDF, public/guides/<file>. */
export const guide = (file: string): string => served(`guides/${file}`);

/** An exercise Colab cannot carry (a browser game, a local notebook), public/exercises/we<n>/<file>. */
export const exercise = (n: number, file: string): string => served(`exercises/we${n}/${file}`);

/** An application to unpack and run on a laptop, a zip in public/apps/we<n>/. */
export const app = (n: number, file: string): string => served(`apps/we${n}/${file}`);

export const weekends: Weekend[] = [
  {
    id: 'we1',
    number: 1,
    title: 'The Nature of Modern AI Applications',
    theme: 'Optimization, linear algebra and neural networks',
    startISO: '2027-02-12',
    fridayRoom: 'LFO C 13',
    saturdayRoom: 'LFO C 13',
    project: 'Kaggle competition',
    summary:
      'Friday looks for the best number step by step, calculates with matrices in Python, builds a small neural network from them, and then finds many numbers at once. Saturday trains a neural network with PyTorch for a competition on Kaggle and introduces Claude Code.',
    // Hours and breaks are those of the master spreadsheet, 28 December 2026. The blocks,
    // in the order of the same day: basic optimization, gradient-based optimization,
    // linear algebra and neural networks, gradient descent at the chocolate museum, the
    // DRW competition. A page to click through is a chip on the row of its topic. The
    // pages are sketches in review, copies made by scripts/copy-materials.sh.
    friday: [
      {
        time: '08:15',
        title: 'Intro, onboarding and basic optimization',
        type: 'lecture',
        links: [
          {
            label: 'Basic optimization',
            url: viz(1, 'basic-optimization'),
            description:
              'The Babylonian square root and two old puzzles, solved with one method: guess, compare with the target, correct the guess by a small multiple of the gap, repeat.',
          },
        ],
      },
      {
        time: '09:00',
        title: 'Basic optimization',
        type: 'exercise',
        links: [
          {
            label: 'Live coding: the square root',
            url: viz(1, 'basic-optimization', 'index.html#session-1'),
            description:
              'The method in Python, written and run in the browser step by step, with nothing to install.',
          },
          {
            label: 'Live coding (optional): two old puzzles',
            url: viz(1, 'basic-optimization', 'index.html#session-puzzles'),
            description:
              'The same method for the cat and for Diophantus: fill the gaps and run your own code in the browser.',
          },
        ],
      },
      {
        time: '10:00',
        title: 'Gradient-based optimization',
        type: 'lecture',
        // The second part of the page of 08:15 and its live coding session.
        links: [
          {
            label: 'The grasshopper',
            url: viz(1, 'basic-optimization', 'index.html#grasshopper'),
            description:
              'The slope under its feet tells the grasshopper which way to jump, and how far.',
          },
          {
            label: 'Live coding: the grasshopper',
            url: viz(1, 'basic-optimization', 'index.html#session-2'),
            description: 'The grasshopper finds its way in Python, one step after the other.',
          },
        ],
      },
      { time: '10:30', title: 'Coffee break at Polysnack, until 11:00', type: 'break' },
      {
        time: '11:00',
        title: 'Linear algebra and neural networks',
        type: 'lecture',
        links: [
          {
            label: 'Matrix calculations in Python',
            url: viz(1, 'matrix-calculations'),
            description:
              'Anna and Marco go shopping, and matrices calculate what their purchases cost and weigh, one click at a time.',
          },
          {
            label: 'Neural networks',
            url: viz(1, 'neural-networks'),
            description:
              'A delivery fee becomes a small neural network, and larger networks follow curves such as the length of the day in Zurich.',
          },
        ],
      },
      {
        time: '12:00',
        title: 'Linear algebra and neural networks',
        type: 'exercise',
        // The first live coding session of each page; its tabs lead to the others.
        links: [
          {
            label: 'Live coding: matrix calculations in Python',
            url: viz(1, 'matrix-calculations', 'index.html#session-1'),
            description:
              'The same calculations as Python code, written and run in the browser step by step.',
          },
          {
            label: 'Live coding: neural networks',
            url: viz(1, 'neural-networks', 'index.html#session-1'),
            description: 'The delivery fee and its network in Python.',
          },
        ],
      },
      { time: '13:00', title: 'Lunch break at Dozentenfoyer, until 14:00', type: 'break' },
      {
        time: '14:00',
        title: 'Gradient descent',
        type: 'lecture',
        links: [
          {
            label: 'Gradient descent at the chocolate museum',
            url: viz(1, 'chocolate-museum'),
            description:
              'Tonight Lea orders fresh chocolates for the groups booked for tomorrow, and each box too many or too few costs 10 francs. Gradient descent finds how many boxes a group of each kind asks for: from one day, then from six.',
          },
        ],
      },
      {
        time: '14:30',
        title: 'Gradient descent',
        type: 'exercise',
        // The first live coding session of the same page; its tabs lead to the second.
        links: [
          {
            label: 'Live coding: the chocolate museum',
            url: viz(1, 'chocolate-museum', 'index.html#session-1'),
            description:
              'The same search as Python code, written and run in the browser step by step.',
          },
        ],
      },
      { time: '15:30', title: 'Coffee break at Polysnack, until 16:00', type: 'break' },
      { time: '16:00', title: 'Summary', type: 'lecture' },
      { time: '17:00', title: 'Welcome apero', type: 'break' },
    ],
    saturday: [
      {
        time: '08:15',
        title: 'Neural networks with PyTorch: the DRW competition',
        type: 'lecture',
        links: [
          {
            label: 'The DRW competition',
            url: viz(1, 'drw'),
            description:
              'A trading firm asks where the price of a crypto coin moves. A neural network in PyTorch learns from 420,708 minutes, predicts 538,150 new ones, and Kaggle scores it.',
          },
        ],
      },
      { time: '09:00', title: 'Neural networks with PyTorch: the DRW competition', type: 'exercise' },
      { time: '10:00', title: 'Coffee break at Cafebar, until 10:30', type: 'break' },
      { time: '10:30', title: 'Claude Code intro', type: 'lecture' },
      { time: '11:00', title: 'Claude Code intro', type: 'exercise' },
      { time: '12:00', title: 'Project intro: Kaggle competition', type: 'project' },
    ],
    resources: [],
    exercises: [
      // Linked, not copied, from w1-cx-public. It runs as it is, there is no solution.
      {
        day: 'saturday',
        time: '09:00',
        title: 'The DRW competition',
        summary:
          'Run the code of the lecture on a graphics card in Colab: sign in to Kaggle, download the data of the competition, train the network, submit its predictions and read your score.',
        url: colab('w1-cx-public', 'drw/drw.ipynb'),
        level: 'easy',
        rank: 1,
      },
    ],
  },
  {
    id: 'we2',
    number: 2,
    title: 'Large Language Models and Their Applications in AI',
    theme: 'From classification and embeddings to language models, RAG and agents',
    startISO: '2027-02-26',
    fridayRoom: 'HG D 7.1',
    saturdayRoom: 'HG D 7.1',
    project: 'Tax agent',
    summary:
      'Friday starts with classification and embeddings, trains a small language model, teaches a model to reason with verifiable rewards, and ends with retrieval-augmented generation. Saturday moves on to agents, with coding exercises, a guest lecture and the introduction to the project.',
    // The rows are those of the master spreadsheet, 26 December 2026. A page to
    // click through is a chip on the row of its topic, its notebook an entry of
    // `exercises` on the CX row that follows. The spreadsheet has no CX row for the
    // Titanic, so its notebook stands on the row of the lecture. The pages are
    // sketches in review, copies made by scripts/copy-materials.sh.
    friday: [
      {
        time: '08:15',
        title: 'Classification and the cross-entropy loss',
        type: 'lecture',
        links: [
          {
            label: 'How does the meeting end? Classification with a small network',
            url: viz(2, 'meeting'),
            description:
              'A decision, another meeting, everyone asleep, or an e-mail: a robot reads the number of people and slides and learns to predict the ending, one click at a time.',
          },
        ],
      },
      { time: '09:00', title: 'Classification and the cross-entropy loss', type: 'exercise' },
      {
        time: '10:00',
        title: 'Training with embeddings: the Titanic case',
        type: 'lecture',
        links: [
          {
            label: 'The Titanic: two numbers for every word',
            url: viz(2, 'titanic'),
            description:
              'Mr or Mrs, 1st or 3rd class: a robot gives every word on the passenger list a place on a map, its embedding, and learns who survived. At the end it meets two surprise guests, and you. One click at a time.',
          },
        ],
      },
      { time: '10:30', title: 'Coffee break at Polysnack, until 11:00', type: 'break' },
      {
        time: '11:00',
        title: 'Large language models (LLMs)',
        type: 'lecture',
        links: [
          {
            label: 'The weather robot: how to train an LLM',
            url: viz(2, 'weather-robot'),
            description:
              'A robot with six words learns to speak: its dictionary of embeddings, its network, the loss and the training, one click at a time.',
          },
        ],
      },
      { time: '12:00', title: 'LLMs', type: 'exercise' },
      { time: '13:00', title: 'Lunch break at Dozentenfoyer, until 14:00', type: 'break' },
      {
        time: '14:00',
        title: 'Reinforcement learning with verifiable rewards (RLVR)',
        type: 'lecture',
        links: [
          {
            label: 'The gift card: how a robot learns from a till',
            url: viz(2, 'gift-card'),
            description:
              'A gift card works once, and what is left on it is lost. A robot imitates the customers of a shop, then it fills baskets by itself and a till checks them. Reasoning models are trained like this.',
          },
        ],
      },
      { time: '14:30', title: 'RLVR', type: 'exercise' },
      { time: '15:30', title: 'Coffee break at Polysnack, until 16:00', type: 'break' },
      {
        time: '16:00',
        title: 'Retrieval-augmented generation (RAG)',
        type: 'lecture',
        links: [
          {
            label: 'Matchmaker: cosine similarity',
            url: viz(2, 'matchmaker'),
            description:
              'Matchmaker looks for people with similar taste in hiking, karaoke and chess. Every person becomes an arrow, and the angle between two arrows says how well two people fit. One click at a time.',
          },
          {
            label: 'Speed dating: contrastive learning',
            url: viz(2, 'contrastive-learning', '1_speed_dating.html'),
            description:
              'Ten dates, ten ratings, ten question marks. Every person gets three random numbers, their embedding, and gradient descent improves them until they agree with the ratings. Then they fill in the question marks.',
          },
          {
            label: 'The useless shop: contrastive learning for a chatbot',
            url: viz(2, 'contrastive-learning', '3_useless_shop.html'),
            description:
              'Needless Goods AG sells nothing you need and wants a chatbot. An encoder turns questions and product texts into embeddings and learns from five examples which ones belong together. This is the retrieval in RAG.',
          },
        ],
      },
    ],
    saturday: [
      {
        time: '08:15',
        title: 'Agents',
        type: 'lecture',
        links: [
          {
            label: 'The stolen recipe: a game about AI agents',
            url: viz(2, 'stolen-recipe'),
            description:
              'A robot spy looks for a stolen fondue recipe in a hotel. Play the spy yourself, then watch a language model do it: a narrator tells it what happens and carries out what it decides.',
          },
          {
            label: 'Inside the robot: what an AI agent is',
            url: viz(2, 'inside-the-robot'),
            description:
              'We open the robot spy of the game. Inside are a language model, which reads a text and writes a text, and a program, which looks, asks and acts. Then the same agent with mail and calendar, and its ten lines of code. One click at a time.',
          },
        ],
      },
      // Two exercises in one hour, as in the spreadsheet; the site writes the first "CX".
      { time: '09:00', title: 'RAG / CX Agents', type: 'exercise' },
      { time: '10:00', title: 'Coffee break at Cafebar, until 10:30', type: 'break' },
      { time: '10:30', title: 'Guest lecture: Christophe Makni', type: 'lecture' },
      { time: '11:00', title: 'Guest lecture continues', type: 'lecture' },
      { time: '12:00', title: 'Project intro: Tax agent', type: 'project' },
    ],
    resources: [],
    exercises: [
      // Linked, not copied, from the folders of w2-cx-public. The complete
      // notebook lies beside each, listed in that repository's SOLUTIONS.md, and is
      // never linked here.
      {
        day: 'friday',
        time: '09:00',
        title: 'How does the meeting end?',
        summary:
          'Build the robot of the lecture and train it on 1000 invented meetings, five tasks: choose the sizes of the network, turn scores into probabilities, write the loss, write one step of the training, enter your own last meeting.',
        url: colab('w2-cx-public', 'meeting/meeting.ipynb'),
        level: 'easy',
        rank: 1,
      },
      {
        day: 'friday',
        time: '10:00',
        title: 'The Titanic: two numbers for every word',
        summary:
          'Build the robot of the lecture and train it on 1000 passengers, six tasks: give every word two numbers, put words and numbers side by side, choose the size of the network, name what the training may change, find out how many numbers a word needs, enter your own ticket.',
        url: colab('w2-cx-public', 'titanic/titanic.ipynb'),
        level: 'easy',
        rank: 2,
      },
      {
        day: 'friday',
        time: '12:00',
        title: 'The weather robot',
        summary:
          'Build the robot of the lecture and train it, five tasks: cut the sentences into samples, choose the sizes of the model, draw the next word, write the loss, write one step of the training.',
        url: colab('w2-cx-public', 'weather-robot/weather_robot.ipynb'),
        level: 'easy',
        rank: 3,
      },
      {
        day: 'friday',
        time: '14:30',
        title: 'The shell game',
        summary:
          'Train the robot of the lecture to think, four tasks: write the check of its answers, compute the weights of its texts, put them into the loss, fill in one round of the training.',
        url: colab('w2-cx-public', 'shell-game/shell_game.ipynb'),
        level: 'easy',
        rank: 4,
      },
      {
        day: 'saturday',
        time: '09:00',
        title: 'The stolen recipe: build an agent',
        summary:
          'Build the robot spy of the game with a small language model, three tasks: write the four steps of its loop, take something away and look at what the robot does, write a mission of your own.',
        url: colab('w2-cx-public', 'stolen-recipe/stolen_recipe.ipynb'),
        level: 'easy',
        rank: 5,
      },
    ],
  },
  {
    id: 'we3',
    number: 3,
    title: 'Models for Visual AI Applications',
    theme: 'Convolutional networks, UNets and diffusion',
    startISO: '2027-03-12',
    fridayRoom: 'HG D 7.1',
    saturdayRoom: 'HG D 7.1',
    project: 'Fashion magazine editor',
    summary:
      'Two days on models that work on images. Friday covers convolutional networks and UNets and gets them running in PyTorch; Saturday moves on to diffusion models and CLIP.',
    friday: [
      {
        // One page for 08:15 and 10:00, a sketch in review, copied by cnn/publish.sh of
        // w3-lecture-material.
        time: '08:15',
        title: 'Convolutional neural networks',
        type: 'lecture',
        links: [
          {
            label: 'Convolutional neural networks',
            url: viz(3, 'cnn'),
            description:
              'How a network reads an image: the image as numbers, a standard network, then filters, the sizes of the tensors and pooling.',
          },
        ],
      },
      { time: '09:00', title: 'Tetris games', type: 'exercise' },
      { time: '10:00', title: 'Convolutional neural networks', type: 'lecture' },
      { time: '10:30', title: 'Coffee break at Polysnack, until 11:00', type: 'break' },
      {
        // A sketch in review, copied by ships/publish.sh of w3-lecture-material; its notebook is
        // an entry of `exercises`.
        time: '11:00',
        title: 'CNNs in PyTorch',
        type: 'exercise',
        links: [
          {
            label: 'Ships from space',
            url: viz(3, 'ships'),
            description:
              'Some ships switch off their radio, but a satellite photo shows them all. A small convolutional network is written in PyTorch line by line, trained on 3,000 photos, and counts the ships of San Francisco Bay.',
          },
        ],
      },
      { time: '12:00', title: 'Lab session', type: 'lab' },
      { time: '13:00', title: 'Lunch break at Dozentenfoyer, until 14:00', type: 'break' },
      {
        // One page for 14:00 and 16:00, a sketch in review, copied by unet/publish.sh of
        // w3-lecture-material.
        time: '14:00',
        title: 'UNets',
        type: 'lecture',
        links: [
          {
            label: 'UNets',
            url: viz(3, 'unet'),
            description:
              'A video call hides the messy room behind Anna. A small UNet with 48 parameters learns which pixels are hers: segmentation, the network, its loss and its training.',
          },
        ],
      },
      { time: '14:30', title: 'UNets', type: 'exercise' },
      { time: '15:30', title: 'Coffee break at Polysnack, until 16:00', type: 'break' },
      { time: '16:00', title: 'UNets', type: 'lecture' },
    ],
    saturday: [
      {
        // A sketch in review, copied by diffusion/publish.sh of w3-lecture-material.
        time: '08:15',
        title: 'Diffusion',
        type: 'lecture',
        links: [
          {
            label: 'Diffusion models',
            url: viz(3, 'diffusion'),
            description:
              'A machine that draws a new face whenever we press a button: destroy a picture with noise in 1,000 steps, train a UNet to see the noise, then start from white noise and create a face that belongs to nobody.',
          },
        ],
      },
      { time: '09:00', title: 'Diffusion', type: 'exercise' },
      { time: '10:00', title: 'Coffee break at Cafebar, until 10:30', type: 'break' },
      { time: '10:30', title: 'CLIP', type: 'lecture' },
      { time: '11:00', title: 'CLIP', type: 'exercise' },
      { time: '12:00', title: 'Project intro: Fashion magazine editor', type: 'project' },
    ],
    resources: [],
    exercises: [
      // Linked, not copied, from w3-cx-public. The complete notebook lies beside it, listed in
      // that repository's SOLUTIONS.md, and is never linked here.
      {
        day: 'friday',
        time: '11:00',
        title: 'Ships from space',
        summary:
          'Write and train the convolutional network of the lecture, three tasks: fill in the sizes of the layers, fill in the prediction and the loss, then find all nine ships of San Francisco Bay with as few parameters as possible. No graphics card is needed.',
        url: colab('w3-cx-public', 'ships/ships.ipynb'),
        level: 'easy',
        rank: 1,
      },
    ],
  },
  {
    id: 'we4',
    number: 4,
    title: 'Riemannian Geometry and Its Applications in AI',
    theme: 'Manifolds, variational autoencoders and adversarial robustness',
    startISO: '2027-04-02',
    fridayRoom: 'HG D 7.1',
    saturdayRoom: 'HG D 7.1',
    project: 'Deepfake detection and generation',
    summary:
      'The closing weekend looks at what a latent space is shaped like: manifolds, variational autoencoders and stable diffusion, then the future of AI. Saturday turns to adversarial attacks, attacks on LLMs and the deepfake project.',
    friday: [
      // The morning in five blocks, each with its own material, as in autumn 2026 (Carlos,
      // 1 January 2027). The spreadsheet still has three.
      {
        time: '08:15',
        title: 'Manifolds',
        type: 'lecture',
        links: [
          {
            label: 'Manifolds',
            url: viz(4, 'manifolds'),
            description:
              'A generator of sunrises: a photo becomes two numbers, and two numbers become a photo. Then charts of faces and of the globe, and flat charts that fold into a cylinder, a torus, a Klein bottle and a projective plane.',
          },
        ],
      },
      { time: '08:45', title: 'Predicting from a photo', type: 'exercise' },
      {
        time: '09:15',
        title: 'Manifold games',
        type: 'exercise',
        links: [
          {
            label: 'Manifold Explorer',
            url: exercise(4, 'manifold-games/manifold-explorer/index.html'),
            description:
              'Walk on a cylinder, a torus, a Klein bottle and three more surfaces through their charts, and fold four of the charts into their surfaces.',
          },
        ],
      },
      {
        time: '09:45',
        title: 'Variational autoencoders',
        type: 'lecture',
        links: [
          {
            label: 'Yogurt cup game',
            url: viz(4, 'yogurt-cups'),
            description:
              'For two people with two laptops: one sees five pictures and describes them in words, the other finds them among all the pictures of the set. The time is the score.',
          },
          {
            label: 'The pufferfish film',
            url: viz(4, 'vae'),
            description:
              'A studio wants the pictures between two drawings. Three numbers per picture, two networks, and a game with yogurt cups.',
          },
          {
            label: 'Sunrise Machine',
            url: exercise(4, 'manifold-games/sunrise-machine/index.html'),
            description:
              'A VAE trained on synthetic sunrises, in the browser: walk through its code space, decode sunrises live and play Find the Sunrise.',
          },
        ],
      },
      {
        time: '10:15',
        title: 'Conditional VAEs and age progression',
        type: 'lecture',
        links: [
          {
            label: 'Conditional VAEs',
            url: viz(4, 'cvae'),
            description:
              'On 5,000 posters every apple has to become an orange, in the same place. Flip the label, see where it fails and why, and then change the age of a face.',
          },
        ],
      },
      { time: '10:30', title: 'Coffee break at Polysnack, until 11:00', type: 'break' },
      { time: '11:00', title: 'Stable diffusion', type: 'lecture' },
      { time: '12:00', title: 'Lab session', type: 'lab' },
      { time: '13:00', title: 'Lunch break at Dozentenfoyer, until 14:00', type: 'break' },
      { time: '14:00', title: 'Stable diffusion', type: 'exercise' },
      { time: '14:30', title: 'Conditional VAE, with a demo', type: 'exercise' },
      { time: '15:30', title: 'Coffee break at Polysnack, until 16:00', type: 'break' },
      { time: '16:00', title: 'Future of AI', type: 'lecture' },
    ],
    saturday: [
      { time: '08:15', title: 'Adversarial attacks', type: 'lecture' },
      { time: '09:00', title: 'Adversarial attacks', type: 'exercise' },
      { time: '10:00', title: 'Coffee break at Cafebar, until 10:30', type: 'break' },
      { time: '10:30', title: 'Attacks on LLMs', type: 'lecture' },
      {
        time: '11:00',
        title: 'Project intro: Deepfake detection and generation',
        type: 'project',
      },
      // Empty in the spreadsheet.
      { time: '12:00', title: '', type: 'tba' },
    ],
    resources: [],
    exercises: [
      // Linked, not copied, from w4-cx-public. A solution lies beside its exercise, listed in
      // that repository's SOLUTIONS.md, and is never linked here.
      {
        day: 'friday',
        time: '08:45',
        title: 'Sunrise time of day estimator',
        summary: 'Five tasks: build a small CNN that reads the time of the day off a picture of a sunrise.',
        url: colab('w4-cx-public', 'sunrise-cnn/sunrise_time_regression.ipynb'),
        level: 'easy',
        rank: 2,
        reference: {
          label: 'Sunrise season classifier',
          url: colab('w4-cx-public', 'sunrise-cnn/sunrise_season_classifier.ipynb'),
        },
      },
      {
        day: 'friday',
        time: '09:45',
        title: 'Pufferfish autoencoder',
        summary: 'Three gaps: squeeze a picture of a fish into three numbers and back, then move the numbers with sliders.',
        url: colab('w4-cx-public', 'pufferfish-autoencoder/pufferfish_autoencoder.ipynb'),
        level: 'easy',
        rank: 1,
        reference: {
          label: 'Ice cream sales',
          url: colab('w4-cx-public', 'pufferfish-autoencoder/pytorch_example.ipynb'),
        },
      },
      {
        day: 'friday',
        time: '09:45',
        title: 'Pufferfish VAE, after the exercise',
        summary:
          "Open it once the pufferfish exercise is done, since its code holds that exercise's answers: the same fish as a variational autoencoder, whose three sliders, in most runs, each do one thing: move a fish sideways, move it up and down, or puff it up.",
        url: colab('w4-cx-public', 'pufferfish-vae/pufferfish_vae.ipynb'),
        demo: true,
      },
      {
        day: 'friday',
        time: '10:15',
        title: 'Apples and oranges',
        summary: 'Run it, flip the label of a fruit, and see whether an apple turns into an orange.',
        url: colab('w4-cx-public', 'apple-orange-autoencoder/apple_orange_autoencoder.ipynb'),
        demo: true,
      },
    ],
  },
];

export const getWeekend = (id: string): Weekend | undefined =>
  weekends.find((w) => w.id === id);

/** Room label of a weekend: one room when Friday and Saturday share it. */
export const weekendRoom = (w: Weekend): string | undefined => {
  const { fridayRoom: fri, saturdayRoom: sat } = w;
  if (fri && sat) return fri === sat ? fri : `Fri ${fri}, Sat ${sat}`;
  return fri ?? sat;
};
