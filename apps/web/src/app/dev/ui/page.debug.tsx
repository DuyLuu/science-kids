'use client';

// Every piece of src/ui in the three age groups. Only built with NEXT_PUBLIC_SK_DEBUG=1.
import { useState } from 'react';
import {
  Art, BottomSheet, ChoiceCard, ContentPicture, FoldNote, IconButton, ICON_NAMES, ListenButton, PaperButton,
  PaperCard, PaperFrame, PaperIcon, PaperTag, ProgressSquares, Seal, type AgeGroup,
} from '../../../ui/index.ts';
import s from './dev.module.css';

const AGES: AgeGroup[] = ['explorer', 'discoverer', 'scientist'];
const ALT = { en: 'A snail on a leaf', vi: 'Con ốc sên trên lá' };
const noop = () => {};

function Pieces({ age }: { age: AgeGroup }) {
  const [chosen, setChosen] = useState('b');
  const [tried, setTried] = useState(0);
  return (
    <section data-age={age} data-testid={`age-${age}`} className={s.age}>
      <h2 className="sk-type-title">{age}</h2>
      <p>Tiếng Việt có dấu: Trái Đất, ô-xi, rễ cây, những chiếc lá, Ưu tiên, Quả đất.</p>
      <h3 className="sk-type-button">Bầu trời đêm · Đường đi của nước</h3>

      <PaperButton icon="arrowForward" data-testid="primary" onClick={() => setTried(tried + 1)}>Tiếp tục {tried || ''}</PaperButton>
      <PaperButton disabled>Trả lời</PaperButton>
      <div className={s.row}>
        <PaperButton variant="secondary" icon="hint" leadingIcon>Gợi ý</PaperButton>
        <PaperButton variant="secondary" icon="retry" leadingIcon>Thử lại</PaperButton>
        <PaperButton variant="secondary" disabled>Tắt</PaperButton>
      </div>
      <div className={s.row}>
        <IconButton icon="arrowBack" label="Quay lại" data-testid="icon" />
        <IconButton icon="close" label="Đóng" />
        <ListenButton label="Nghe" disc="paper" second={{ label: 'Nghe tiếng Việt', onClick: noop }} onClick={noop} />
        <ListenButton label="Nghe câu hỏi" disc="paper" onClick={noop} />
      </div>

      <div className={s.grid} role="radiogroup" aria-label="Lựa chọn">
        {[['a', 'Con cá'], ['b', 'Con ốc sên']].map(([key, name]) => (
          <ChoiceCard key={key} role="radio" aria-checked={chosen === key} state={chosen === key ? 'selected' : 'idle'} onClick={() => setChosen(key!)}>
            {name}
          </ChoiceCard>
        ))}
        <ChoiceCard state="correct" mark="Đúng">Lá cây</ChoiceCard>
        <ChoiceCard state="wrong" mark="Chưa đúng">Hòn đá</ChoiceCard>
        <ChoiceCard state="missed" mark="Đáp án">Rễ cây</ChoiceCard>
        <ChoiceCard disabled>Đã khoá</ChoiceCard>
      </div>

      <PaperCard>Thẻ giấy</PaperCard>
      <PaperCard variant="sunken">Thẻ giấy lõm sâu</PaperCard>
      <PaperCard variant="inactive">Thẻ chưa mở</PaperCard>

      <div className={s.row}>
        <PaperTag>Bài 3</PaperTag>
        <PaperTag variant="eyebrow">Khởi động</PaperTag>
        <PaperTag variant="chip" dot="var(--sk-color-palette-la-tre)">Thực vật</PaperTag>
        <PaperTag variant="label">Em có biết?</PaperTag>
      </div>
      <div className={s.row}>
        <Seal size="small" tone="correct" icon="tick" label="Xong" />
        <Seal size="medium" icon="star" label="Sao" />
        <Seal size="row" tone="correct" icon="check" label="Đúng" />
        <Seal size="goal" icon="flame" label="Chuỗi ngày" />
        <Seal>Giỏi</Seal>
      </div>

      <ProgressSquares count={4} current={1} label="Bước 2 trên 4" />
      <ProgressSquares count={4} current={2} labels={['Khởi động', 'Học', 'Chơi', 'Quiz']} label="Bước 3 trên 4: Chơi" />
      <ProgressSquares count={6} current={3} small label="Câu 4 trên 6" />

      <FoldNote title="Gần đúng rồi!">Em nhìn lại hình con ốc sên nhé.</FoldNote>

      <div className={s.row}>
        <ContentPicture src="/art/ArtMascot.svg" alt={ALT} size={140} />
        <ContentPicture src="/art/khong-co.webp" alt={ALT} size={140} />
        <ContentPicture src="/art/ArtWelcomeHills.svg" alt={null} box="whole" size={120} />
      </div>
      <div className={s.row}>
        <Art name="ArtMascot" size={72} />
        <Art name="ArtMascotHappy" size={72} />
        <Art name="ArtMascotThink" size={72} />
        <Art name="ArtMascotTalk" size={72} />
      </div>
      <div className={s.row}>{ICON_NAMES.map((name) => <span key={name} title={name}><PaperIcon name={name} size={24} /></span>)}</div>

      <BottomSheet aria-label="Kết quả">
        <Seal size="large" tone="correct" icon="tick" label="Đúng rồi" />
        <p className="sk-type-title-s">Đúng rồi!</p>
        <p>Ốc sên mang nhà trên lưng.</p>
        <PaperButton>Câu tiếp theo</PaperButton>
      </BottomSheet>
    </section>
  );
}

export default function DevUI() {
  return (
    <PaperFrame width="wide">
      <h1 className="sk-type-title-l">Mảnh giấy (src/ui)</h1>
      <div className={s.ages}>{AGES.map((age) => <Pieces key={age} age={age} />)}</div>
    </PaperFrame>
  );
}
