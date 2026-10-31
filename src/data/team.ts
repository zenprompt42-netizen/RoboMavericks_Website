export interface TeamMember {
  name: string;
  grade: string;
  school: string;
  bio: string;
  skills: string[];
  achievements: string[];
  funFact: string;
  icon: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Sanskruth Gopinath',
    grade: '8th Grade',
    school: 'William Hopkins Middle School',
    bio: 'Hello, I am Sanskruth Gopinath. Currently, I am in 8th grade at William Hopkins Middle School in Fremont, CA. I have participated in First Lego League (FLL). I know coding in Scratch, Python, Java, and C++ for Arduino IDE. I have also made the Science Bowl school team in the very competitive William Hopkins Middle School, a national winning school. I also was on the FPS team that got to the state competition part of STEM. My other activities are Science Bowl, Quiz Bowl, Martial arts, Trombone, Scouting, Chess and solving Rubik\u2019s cubes (2x2, 3x3, 4x4, Pyraminx, Twisted 3x3).',
    skills: ['Scratch', 'Python', 'Java', 'C++', 'Arduino', 'Science Bowl', 'Quiz Bowl', 'FPS', 'Rubik\u2019s Cubes'],
    achievements: [
      'PVSA Silver (teaching coding to kids, part of Yobea)',
      'National Mathematics bee Semifinalist',
      'Made the Science Bowl team in the very competitive William Hopkins Middle School, a national winning school',
      'Decathlon Science bowl winner Hopkins',
      'Quiz Bowl participant and winner for William Hopkins Middle school',
      'Participated in National Science, Geography, and History bee',
      'Invitation for International Geography Bee',
      'West Coast World Martial Arts Black belt with tournament medals',
      'FPS State competition',
      'On Scioly school team for William Hopkins Middle School',
      'FLL Explore: Trailblazer',
      'FLL Challenge: Core Values',
    ],
    funFact: 'I like to make games in my free time, study, and play with friends!',
    icon: 'Cpu',
  },
  {
    name: 'Emaan Bajwa',
    grade: '8th Grade',
    school: 'William Hopkins Middle School',
    bio: 'Hi! I\u2019m Emaan Bajwa. Currently, I\u2019m in 8th grade at William Hopkins Junior High School in Fremont, California. My experience in robotics is VEX IQ and Arduino hardware and software. I participate in various school clubs, play chess, speak 3 languages: English, Spanish, and Punjabi as well as being a Boy Scout, coding in Scratch, Python, and Java.',
    skills: ['Arduino', 'Scratch', 'Python', 'Java', 'Soccer'],
    achievements: [
      'Best Age-Friendly City Award in the Future City Competition',
      'Competed at the state and regional level in multiple STEM and engineering competitions',
      'Robotics experience with Arduino projects',
      'Leadership and teamwork experience through school activities, clubs, and Boy Scouts',
      'Former Taekwondo purple belt',
    ],
    funFact: 'Outside of STEM, I compete in soccer at the ECNL level, where I continue developing discipline, teamwork, communication, and perseverance as an athlete. One fun fact about me is I like to develop games in my free time.',
    icon: 'Gamepad2',
  },
  {
    name: 'Kabir Kishore',
    grade: '8th Grade',
    school: 'William Hopkins Middle School',
    bio: 'Hi, I\u2019m Kabir Kishore! I\u2019m an 8th grader at Hopkins Junior High School in Fremont, California. I love robotics, 3D printing, and coding in C++, Python, and JavaScript. What I enjoy most is where hardware and software meet \u2014 designing a part, wiring it up, then coding it to life. Lately I\u2019ve been building with tools like Bolt, Lovable, and Replit to turn ideas into things I\u2019ll actually use.',
    skills: ['C++', 'Python', 'JavaScript', 'Arduino', '3D Printing', 'Speedcubing'],
    achievements: [
      'World record: helped set the longest virtual Shloka recitation marathon.',
      'Apps I\u2019ve built: a home-library barcode scanner, a stock tracker, and a family chore manager.',
      'Electronics: hands-on Arduino projects in C++ with sensors and control logic.',
      '3D printing: self-taught through repeated projects, tuning designs and print settings.',
    ],
    funFact: 'When I\u2019m not building something, I like playing volleyball and pickleball. In my free time, I love speedcubing, playing chess, practicing yo-yo tricks, and constantly tinkering with new 3D prints.',
    icon: 'CircuitBoard',
  },
  {
    name: 'Francis Chan',
    grade: '8th Grade',
    school: 'William Hopkins Middle School',
    bio: 'Hello, my name is Francis Chan. I speak both English and Cantonese. Currently, I am going to 8th grade at William Hopkins Middle School in Fremont, CA. I am playing viola in orchestra for the fifth year. I used to participate in Boy Scouts, and I am currently learning coding in Python.',
    skills: ['Python', 'Bilingual', 'Viola', 'Debate', 'Marble Runs'],
    achievements: [
      'Member of an FPS Global Issues team that qualified for the State Bowl',
      'Runs a YouTube channel showcasing complex, creative marble runs',
      'Member of a 1st-place debate team in a former debate class',
      'Won 8 trophies in Cantonese speech competitions',
      'Second principal viola in orchestra',
    ],
    funFact: 'Apart from these things, I do swimming in CDST. In my free time, I volunteer at a homeless outreach program. I also like to play with my friends and travel, especially to national parks.',
    icon: 'Music',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const teamStats: Stat[] = [
  { value: '4', label: 'Team Members' },
  { value: '1', label: 'Rookie FTC Season' },
  { value: '#36739', label: 'Team Number' },
  { value: '∞', label: 'Ideas Built' },
];

export interface Skill {
  name: string;
  icon: string;
}

export const teamSkills: Skill[] = [
  { name: 'FLL', icon: 'Trophy' },
  { name: 'Arduino', icon: 'CircuitBoard' },
  { name: 'Python', icon: 'Code' },
  { name: 'Java', icon: 'Code' },
  { name: 'C++', icon: 'Code' },
  { name: 'JavaScript', icon: 'Code' },
  { name: 'Scratch', icon: 'Blocks' },
];
