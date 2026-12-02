import { Link } from 'react-router-dom';

import coverImage from '../assets/cover.png';
import { APP_NAME } from '../config/github';

export function Cover() {
  return (
    <header className="relative h-[220px] overflow-hidden bg-surface sm:h-[296px]">
      <img
        src={coverImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover object-center"
      />

      <Link
        to="/"
        aria-label={`${APP_NAME} — ir para a página inicial`}
        className="absolute left-1/2 top-[18%] flex h-[40%] w-[min(260px,55%)] -translate-x-1/2 items-center justify-center rounded-lg"
      >
        <span className="sr-only">{APP_NAME} — ir para a página inicial</span>
      </Link>
    </header>
  );
}
