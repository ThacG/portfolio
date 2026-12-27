// Public descriptions only. Omit private repository paths and credentials.
const source = name => 'https://github.com/ThacG/'+name;
export const projects = [
  {
    title:'DoubleG Studio', type:'Web', role:'Co-founder · Web development',
    summary:'A game studio website where members can play mini-games and staff can manage Discord bots.',
    problem:'A visitor should be able to try a game straight away. Changing server settings or claiming rewards needs a verified identity.',
    solution:'I built a React site with a guest arcade and a Supabase sign-in flow. The dashboard connects Discord accounts to server roles. A Netlify function handles privileged requests, keeping bot credentials out of the browser.',
    tags:['React','TypeScript','Supabase','Netlify'],site:'https://doubleg.cc',code:source('DoubleG-Website')
  },
  {
    title:'Whisper Desktop', type:'AI', role:'Desktop development · Final-year project rebuild',
    summary:'A Windows app that transcribes a queue of videos locally, even without an internet connection.',
    problem:'Transcribing several recordings by hand meant repeating the same steps for every file. Sending the videos to a remote service would also mean uploading the footage.',
    solution:'I connected a Tkinter interface to FFmpeg and Whisper. Users choose a model, queue files and get a text transcript for each video. The portable Windows build bundles the base model so the first run can work offline on a CPU.',
    tags:['Python','Whisper','PyTorch','FFmpeg'],code:source('Whisper-Project')
  },
  {
    title:'VLCA',type:'Web',role:'Tournament organiser · Web development',
    summary:'A shared pick-and-ban board for competitive Volleyball Legends matches.',
    problem:'In a live draft, both teams need to know who acts next and which choices are still legal. Refreshing the page should never restart a match.',
    solution:'I built the coin flip, pick, ban and swap flows in TypeScript and React. Supabase stores the match state so teams can recover their draft. Admin controls let organisers manage the session.',
    tags:['TypeScript','React','Supabase','PostgreSQL'],site:'https://vlca.net'
  },
  {
    title:'DoubleG AI Studio',type:'AI',role:'Co-founder · Discord automation',
    summary:'Seven Discord bots that help a game studio handle support, moderation and development requests.',
    problem:'A bug report can go to a development team. A private appeal needs a much smaller audience. Putting every request in one queue would expose sensitive conversations.',
    solution:'I configured separate bot roles and built ticket flows around Discord permissions. Staff can claim cases, export transcripts and reopen discussions. Model routing helps manage AI costs, while founders retain approval over spending and merges.',
    tags:['Python','discord.py','SQLite','Railway','GitHub'],code:source('AI-Game-Studio')
  },
  {
    title:'You Asked For This!',type:'Games',role:'DoubleG · Co-op prototype',
    summary:'A timed supermarket rescue where one teammate can get the entire crew out.',
    problem:'Players can reach the lift at different times. Individual clients could disagree about whether a team made it out before closing.',
    solution:'The Roblox server owns the timer, proximity checks and final result. I separated round rules from the playable floor so they can be tested in Lua. The current prototype uses one supermarket layout with 16 round configurations.',
    tags:['Luau','Rojo','Roblox Studio'],code:source('You-Asked-For-This')
  },
  {
    title:'Anime Ricochet RNG',type:'Games',role:'Independent game · In development',
    summary:'A roguelite about lining up ricochets and drafting upgrades between volleys.',
    problem:'Short runs need room for experimentation, but players also want collecting fighters to matter across sessions.',
    solution:'I separated the design into two loops. Inside an arena, players aim projectiles, draft upgrades and discover fusions. Between runs, the collection gives them a reason to try different combinations. Device testing and balancing are still in progress.',
    tags:['Luau','Roblox Studio','Rojo']
  },
  {
    title:'Raise Chickens',type:'Games',role:'Commission · Team collaboration',
    summary:'Quest tracking and auction interaction design for a shared Roblox game.',
    problem:'An auction needs a clear introduction for new players without slowing down players who already know how to bid.',
    solution:'My contribution focused on the quest tracker and an auction flow with a first-visit introduction. The design uses item-specific starting prices and a variable close time. I worked within the team’s folder structure so changes could be reviewed separately.',
    tags:['Roblox UI','Luau','Rojo']
  },
  {
    title:'Yuki Desktop',type:'AI',role:'Personal experiment · AIRI configuration',
    summary:'A desktop companion experiment combining local inference, voice and screen context.',
    problem:'A conversational model can answer a question about text but needs extra context to discuss what is happening on screen.',
    solution:'I configured AIRI Desktop with Qwen through Ollama and connected an ElevenLabs voice. I tested screen capture and character prompts to explore how much context the assistant needed. AIRI provides the desktop interface and avatar runtime.',
    tags:['AIRI','Ollama','Qwen','ElevenLabs']
  },
  {
    title:'Sword combat sandbox',type:'Games',role:'Gameplay prototype',
    summary:'A practice arena for experimenting with directional movement and three sword styles.',
    problem:'A fast dash is useful for closing distance, but unlimited dashes make timing attacks less important.',
    solution:'I prototyped stamina costs, exhaustion, directional dashes and a soft camera lock. The sandbox lets players switch between katana, odachi and tanto. The Iai attack is the first damage test, with full duelling still to come.',
    tags:['Luau','Roblox Studio']
  },
  {
    title:'Thac.fyi',type:'Web',role:'Personal portfolio · Creative coding',
    summary:'The interactive wire sculpture on this page, drawn from equations in the browser.',
    problem:'How can a visitor turn a knot into a wave without downloading a 3D model or video?',
    solution:'Each shape uses the same 14,080 points. JavaScript moves corresponding points into place, rotates the surface in three dimensions and projects it onto a canvas. Grouping lines by depth reduces drawing calls. Animation stops when the sculpture leaves the screen.',
    tags:['JavaScript','Canvas 2D','CSS','HTML'],code:source('portfolio')
  }
];
