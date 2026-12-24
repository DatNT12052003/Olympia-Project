import type { MatchView, RoomState } from '@olympia/shared';
import { useRemainingMs } from './match-format';
import type { MatchFxProps } from './match-fx';
import {
  AccelerationPlayer,
  FinishPlayer,
  ObstaclePlayer,
  type PlayerActions,
  TiebreakPlayer,
  WarmupPlayer,
} from './player-rounds';
import { PlayerShell } from './player-shell';

export type { PlayerActions } from './player-rounds';

function RoundContent({
  view,
  actions,
  remaining,
}: {
  view: MatchView;
  actions: PlayerActions;
  remaining: number | null;
}) {
  const round = view.round;
  const props = { view, actions, remaining };
  switch (round.type) {
    case 'warmup':
      return <WarmupPlayer {...props} round={round} />;
    case 'obstacle':
      return <ObstaclePlayer {...props} round={round} />;
    case 'acceleration':
      return <AccelerationPlayer {...props} round={round} />;
    case 'finish':
      return <FinishPlayer {...props} round={round} />;
    case 'tiebreak':
      return <TiebreakPlayer {...props} round={round} />;
  }
}

/**
 * Màn người chơi trong trận (PlayerAnswer, PlayerBuzz, PlayerDesktop*, Acceleration*, FinishPick*,
 * PlayerDesktopObstacle, FinishStealTablet), bố cục một màn hình theo DL-056.
 */
export function PlayerMatch({
  view,
  room,
  clockOffset,
  actions,
  fx,
}: {
  view: MatchView;
  room: RoomState;
  clockOffset: number;
  actions: PlayerActions;
  fx: MatchFxProps;
}) {
  const remaining = useRemainingMs(view.timer, clockOffset);
  const step = 'phase' in view.round ? view.round.phase : '';
  return (
    <PlayerShell
      view={view}
      room={room}
      remaining={remaining}
      fx={fx}
      contentKey={`${view.roundIndex}|${step}|${view.round.question?.ref ?? ''}`}
    >
      <RoundContent view={view} actions={actions} remaining={remaining} />
    </PlayerShell>
  );
}
