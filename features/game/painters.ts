import { GAME_WIDTH, GAME_HEIGHT, BIRD_START_X, GROUND_HEIGHT, PIPE_WIDTH, SKINS, DIFFICULTIES, BIRD_WIDTH, BIRD_HEIGHT } from '../../constants';
import type { CatSkin, PowerUp, GameState } from '../../types';

export const drawBackground = (ctx: CanvasRenderingContext2D, isDarkMode: boolean, reducedMotion: boolean, gameTime: number) => {
  // Cozy Living Room Theme
  const wallColor = isDarkMode ? '#4a5568' : '#fef3c7'; // Slate for night, pale yellow for day
  const windowFrameColor = isDarkMode ? '#5a2d0c' : '#a0522d'; // Darker wood colors
  const skyColor = isDarkMode ? '#0f172a' : '#87CEEB';

  // 1. Draw the wall
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // 2. Draw a simple wallpaper pattern (subtle dots)
  ctx.fillStyle = isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
  for (let y = 0; y < GAME_HEIGHT; y += 30) {
      for (let x = 0; x < GAME_WIDTH; x += 30) {
          ctx.beginPath();
          ctx.arc(x + ((y/30)%2 * 15), y, 2, 0, Math.PI * 2);
          ctx.fill();
      }
  }

  // 3. Draw the window
  const windowMargin = 40;
  const windowY = 60;
  const windowHeight = 400;
  
  // Window Sky view
  ctx.fillStyle = skyColor;
  ctx.fillRect(windowMargin, windowY, GAME_WIDTH - windowMargin * 2, windowHeight);

  // Parallax clouds/stars inside the window
  if (!reducedMotion) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(windowMargin, windowY, GAME_WIDTH - windowMargin * 2, windowHeight);
      ctx.clip(); // Clip to window bounds

      const layer1Speed = 0.1;
      ctx.fillStyle = isDarkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.8)';
      const numClouds = 10;
      
      for (let i = 0; i < numClouds; i++) {
          const cloudLoopDuration = (GAME_WIDTH + 100) / layer1Speed;
          const x1 = (-(gameTime * layer1Speed) + (i * 120)) % (GAME_WIDTH + 100) - 50;
          const y1 = windowY + 20 + (i % 4 * (windowHeight/4));
          ctx.beginPath();
          ctx.arc(x1, y1, 20 + (i%2*10), 0, Math.PI * 2);
          ctx.fill();
      }
       ctx.restore(); // Stop clipping
  }
  
  // Window Frame
  ctx.strokeStyle = windowFrameColor;
  ctx.lineWidth = 15;
  ctx.strokeRect(windowMargin, windowY, GAME_WIDTH - windowMargin * 2, windowHeight);
  
  // Window Panes
  ctx.beginPath();
  ctx.moveTo(GAME_WIDTH / 2, windowY);
  ctx.lineTo(GAME_WIDTH / 2, windowY + windowHeight);
  ctx.moveTo(windowMargin, windowY + windowHeight / 2);
  ctx.lineTo(GAME_WIDTH - windowMargin, windowY + windowHeight / 2);
  ctx.stroke();

  // Draw a simple shelf
  const shelfY = 550;
  ctx.fillStyle = windowFrameColor;
  ctx.fillRect(80, shelfY, 260, 15);
  // Book on shelf
  ctx.fillStyle = '#b91c1c'; // Red book
  ctx.fillRect(100, shelfY - 40, 30, 40);
  // Potted plant
  ctx.fillStyle = '#84cc16'; // Green plant
  ctx.beginPath();
  ctx.arc(250, shelfY - 30, 20, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#d2691e'; // Pot color
  ctx.fillRect(240, shelfY - 20, 20, 20);
};

export const drawPipes = (ctx: CanvasRenderingContext2D, pipes: { x: number; gapY: number }[], isDarkMode: boolean) => {
  const pipeHeadHeight = 30;
  const pipeColor = isDarkMode ? '#718096' : '#deb887'; // Lighter slate for night
  const pipeAccent = isDarkMode ? '#94a3b8' : '#f5deb3'; // Even lighter slate for night accent
  
  if (isDarkMode) {
    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
    ctx.shadowBlur = 15;
  }

  pipes.forEach(pipe => {
    const gap = DIFFICULTIES.normal.pipeGap; // Use a fixed gap for drawing consistency
    const topPipeY = pipe.gapY - gap / 2;
    const bottomPipeY = pipe.gapY + gap / 2;

    // Top pipe (yarn ball)
    ctx.fillStyle = pipeAccent;
    ctx.beginPath();
    ctx.arc(pipe.x + PIPE_WIDTH / 2, topPipeY, PIPE_WIDTH / 2 + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pipeColor;
    ctx.fillRect(pipe.x, 0, PIPE_WIDTH, topPipeY);


    // Bottom pipe (scratching post)
    ctx.fillStyle = pipeColor;
    ctx.fillRect(pipe.x, bottomPipeY, PIPE_WIDTH, GAME_HEIGHT - bottomPipeY);
    ctx.fillStyle = pipeAccent;
    ctx.fillRect(pipe.x - 5, bottomPipeY, PIPE_WIDTH + 10, pipeHeadHeight);
  });

  if (isDarkMode) {
    ctx.restore();
  }
};

export const drawGround = (ctx: CanvasRenderingContext2D, isDarkMode: boolean, reducedMotion: boolean, gameTime: number) => {
  const floorColor = isDarkMode ? '#5a2d0c' : '#cd853f'; // Darker wood for night, lighter for day
  const baseboardColor = isDarkMode ? '#331a00' : '#8B4513'; // SaddleBrown
  const plankLineColor = isDarkMode ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.1)';

  // Main floor color
  ctx.fillStyle = floorColor;
  ctx.fillRect(0, GAME_HEIGHT - GROUND_HEIGHT, GAME_WIDTH, GROUND_HEIGHT);

  // Wood planks (horizontal lines are static, vertical lines scroll)
  ctx.strokeStyle = plankLineColor;
  ctx.lineWidth = 2;

  // Horizontal lines
  const plankHeight = 33;
  for (let i = 1; i <= Math.floor(GROUND_HEIGHT / plankHeight); i++) {
      const y = GAME_HEIGHT - GROUND_HEIGHT + (i * plankHeight);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(GAME_WIDTH, y);
      ctx.stroke();
  }
  
  // Vertical lines (scrolling)
  if (!reducedMotion) {
      const plankWidth = 100;
      const speed = 3; // Game speed from constants
      const offset = (gameTime * speed * 0.1) % plankWidth;
      
      for (let i = 0; i < GAME_WIDTH / plankWidth + 2; i++) {
          const x = (i * plankWidth) - offset;
          ctx.beginPath();
          ctx.moveTo(x, GAME_HEIGHT - GROUND_HEIGHT);
          ctx.lineTo(x, GAME_HEIGHT);
          ctx.stroke();
      }
  }

  // Baseboard
  ctx.fillStyle = baseboardColor;
  ctx.fillRect(0, GAME_HEIGHT - GROUND_HEIGHT, GAME_WIDTH, 15);
};

const PIXEL_MAP = [
  [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 3, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 0],
  [2, 0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 2],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 1, 1],
  [0, 0, 0, 2, 2, 1, 1, 1, 1, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
];
const PIXEL_SIZE = 4; // Each "pixel" in the map will be a 4x4 square on canvas

export const drawCat = (ctx: CanvasRenderingContext2D, catY: number, skin: CatSkin, velocity: number, powerUp: PowerUp | null) => {
  const skinData = SKINS[skin];
  const colorMap: Record<number, string> = {
    1: skinData.colors.body,
    2: skinData.colors.detail1,
    3: skinData.colors.detail2,
  };
  const angle = Math.atan(velocity / 10);

  ctx.save();
  // We want crisp pixels, so disable smoothing
  ctx.imageSmoothingEnabled = false;

  // Translate to the center of the cat sprite for rotation
  const catCenterX = BIRD_START_X + BIRD_WIDTH / 2;
  const catCenterY = catY + BIRD_HEIGHT / 2;
  ctx.translate(catCenterX, catCenterY);
  ctx.rotate(angle);
  
  // Translate back so drawing starts from the top-left corner of the rotated sprite
  ctx.translate(-BIRD_WIDTH / 2, -BIRD_HEIGHT / 2);

  if (powerUp?.type === 'nine-lives' && powerUp.active) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.beginPath();
      ctx.arc(BIRD_WIDTH / 2, BIRD_HEIGHT / 2, 35, 0, Math.PI * 2);
      ctx.fill();
  }
  if (powerUp?.type === 'catnip-zoom' && powerUp.active) {
      ctx.shadowColor = '#a78bfa';
      ctx.shadowBlur = 15;
  }
  
  // Draw the pixelated cat
  PIXEL_MAP.forEach((row, y) => {
      row.forEach((pixel, x) => {
          if (pixel !== 0) {
              ctx.fillStyle = colorMap[pixel];
              // Using Math.floor to prevent sub-pixel rendering which can cause blurriness
              ctx.fillRect(Math.floor(x * PIXEL_SIZE), Math.floor(y * PIXEL_SIZE), PIXEL_SIZE, PIXEL_SIZE);
          }
      });
  });

  // Reset shadow and restore context
  ctx.shadowBlur = 0;
  ctx.restore();
};

export const drawPausedText = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.fillStyle = 'white';
    ctx.font = '50px "Comic Sans MS", cursive';
    ctx.textAlign = 'center';
    ctx.fillText('Tap to Start', GAME_WIDTH / 2, GAME_HEIGHT / 2);
};

export const drawFishTreats = (ctx: CanvasRenderingContext2D, treats: GameState['fishTreats']) => {
    treats.forEach(treat => {
        if (!treat.collected) {
            ctx.fillStyle = '#ff8c00'; // Orange
            ctx.beginPath();
            ctx.moveTo(treat.x, treat.y);
            ctx.lineTo(treat.x + 15, treat.y + 10);
            ctx.lineTo(treat.x, treat.y + 20);
            ctx.lineTo(treat.x - 15, treat.y + 10);
            ctx.closePath();
            ctx.fill();
        }
    });
};

export const drawPowerUp = (ctx: CanvasRenderingContext2D, powerUp: PowerUp) => {
    ctx.save();
    ctx.translate(powerUp.spawnX, powerUp.spawnY);
    if(powerUp.type === 'catnip-zoom') {
        ctx.fillStyle = '#a78bfa'; // violet
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = 'bold 20px "Comic Sans MS"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Z', 0, 1);
    } else { // nine-lives
        ctx.fillStyle = '#fde047'; // yellow
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = 'bold 20px "Comic Sans MS"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('9', 0, 1);
    }
    ctx.restore();
};