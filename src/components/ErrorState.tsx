import { Link } from 'react-router-dom';

import type { ApiError } from '../services/errors';
import { AlertIcon } from './icons';

export type ErrorContext = 'profile' | 'issues' | 'post';

interface ErrorStateProps {
  error: ApiError;
  context?: ErrorContext;
  onRetry?: () => void;
}

interface ErrorCopy {
  title: string;
  message: string;
}

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
});

function describeError(error: ApiError, context: ErrorContext): ErrorCopy {
  switch (error.kind) {
    case 'rate-limit': {
      let when = '';
      if (error.retryAfterSeconds != null) {
        when = ` Tente novamente em cerca de ${error.retryAfterSeconds} segundos.`;
      } else if (error.resetAt) {
        when = ` O limite deve ser renovado por volta de ${timeFormatter.format(error.resetAt)}.`;
      }
      return {
        title: 'Limite de requisições atingido',
        message: `A API pública do GitHub limitou temporariamente as consultas.${when}`,
      };
    }
    case 'not-found':
      return context === 'post'
        ? {
            title: 'Publicação não encontrada',
            message:
              'A publicação solicitada não existe, foi removida ou o número informado está incorreto.',
          }
        : {
            title: context === 'profile' ? 'Perfil não encontrado' : 'Conteúdo não encontrado',
            message: 'O recurso solicitado não foi encontrado no GitHub.',
          };
    case 'network':
      return {
        title: 'Falha de conexão',
        message:
          'Não foi possível conectar à API do GitHub. Verifique sua internet e tente novamente.',
      };
    case 'invalid-response':
      return {
        title: 'Resposta inesperada',
        message: 'A API do GitHub retornou dados em um formato que não foi possível interpretar.',
      };
    case 'forbidden':
      return {
        title: 'Acesso não autorizado',
        message: 'A API do GitHub recusou a consulta. Tente novamente mais tarde.',
      };
    case 'server':
      return {
        title: 'GitHub indisponível',
        message: 'A API do GitHub está com problemas no momento. Tente novamente em instantes.',
      };
    case 'config':
      return {
        title: 'Configuração ausente',
        message: error.message,
      };
    default:
      return {
        title: 'Não foi possível carregar',
        message: error.message || 'Ocorreu um erro inesperado. Tente novamente.',
      };
  }
}

export function ErrorState({ error, context = 'issues', onRetry }: ErrorStateProps) {
  const copy = describeError(error, context);
  const canRetry = Boolean(onRetry) && error.kind !== 'not-found';

  return (
    <div
      role="alert"
      className="rounded-card border border-border bg-card p-6 text-center sm:p-8"
    >
      <AlertIcon className="mx-auto size-8 text-brand" />
      <h2 className="mt-4 text-xl font-bold text-strong">{copy.title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-subtle">{copy.message}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {canRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-10 items-center justify-center rounded-md bg-brand px-4 text-sm font-bold text-[#040f1a] transition-colors hover:bg-brand/90"
          >
            Tentar novamente
          </button>
        ) : null}

        {error.kind === 'not-found' && context === 'post' ? (
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border px-4 text-sm font-bold text-soft transition-colors hover:border-brand hover:text-strong"
          >
            Voltar para a home
          </Link>
        ) : null}
      </div>
    </div>
  );
}
