import type { Metadata } from 'next';
import { BISE_BOARDS } from '@/lib/data/biseBoards';
import { BiseBoardResultTemplate } from '@/components/BiseBoardResultTemplate';

const BOARD_SLUG = 'fbise-federal-board-result';
const board = BISE_BOARDS[BOARD_SLUG];

export const metadata: Metadata = {
  title: board.metaTitle,
  description: board.metaDescription,
  openGraph: {
    title: board.metaTitle,
    description: board.metaDescription,
    url: 'https://www.pakistaninfohub.com/education/fbise-federal-board-result',
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/education/fbise-federal-board-result',
  },
};

export default function Page() {
  return <BiseBoardResultTemplate board={board} />;
}
