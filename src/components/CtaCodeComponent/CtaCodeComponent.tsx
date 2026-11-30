import { useState } from 'react';

export interface CtaCodeComponentProps {
  title?: string;
  href?: string;
  variant?: 'black' | 'light' | 'white';
}

const ArrowDefault = ({ color }: { color: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20.4788 20.4788"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ display: 'block', transform: 'rotate(90deg)' }}
  >
    <path
      d="M10.2394 14.6277V5.85107"
      stroke={color}
      strokeWidth="1.46277"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.04523 8.04523L10.2394 5.85107L12.4335 8.04523"
      stroke={color}
      strokeWidth="1.46277"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.7474 10.2394C19.7474 15.4905 15.4905 19.7474 10.2394 19.7474C4.98826 19.7474 0.731384 15.4905 0.731384 10.2394C0.731384 4.98826 4.98826 0.731384 10.2394 0.731384C15.4905 0.731384 19.7474 4.98826 19.7474 10.2394Z"
      stroke={color}
      strokeWidth="1.46277"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowHovered = ({ color }: { color: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20.4788 20.4788"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ display: 'block' }}
  >
    <path
      d="M7.13638 13.3424L13.3424 7.13638M13.3424 10.2394L13.3424 7.13638L10.2394 7.13638M16.9625 16.9625C13.2494 20.6757 7.22931 20.6757 3.51621 16.9625C-0.196892 13.2494 -0.196891 7.22931 3.51621 3.51621C7.22931 -0.196892 13.2494 -0.196892 16.9625 3.51621C20.6757 7.22931 20.6757 13.2494 16.9625 16.9625Z"
      stroke={color}
      strokeWidth="1.46277"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity={0.7}
    />
  </svg>
);

export const CtaCodeComponent = ({
  title = 'EMPIEZA TU PROYECTO',
  href = '#',
  variant = 'black',
}: CtaCodeComponentProps) => {
  const [hovered, setHovered] = useState(false);

  const isDark = variant === 'black';
  const bg = isDark ? 'bg-[#353535]' : variant === 'white' ? 'bg-white' : 'bg-[#F2EEE9]';
  const textDefault = isDark ? 'rgba(242,238,233,1)' : 'rgba(14,14,14,1)';
  const textHovered = isDark ? 'rgba(242,238,233,0.7)' : 'rgba(14,14,14,0.7)';
  const iconColor = isDark ? '#F2EEE9' : '#0E0E0E';

  return (
    <a
      href={href}
      className={`flex items-center justify-between gap-[20px] px-[20px] py-[10px] ${bg} rounded-[3px] w-full cursor-pointer no-underline`}
      style={{ minWidth: 'max-content' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="font-['Helveticaneue'] text-[16px] font-normal uppercase tracking-[0.02em] leading-none whitespace-nowrap"
        style={{
          color: hovered ? textHovered : textDefault,
          transition: 'color 300ms ease',
        }}
      >
        {title}
      </span>
      <div className="relative shrink-0 w-[20px] h-[20px]">
        <span
          style={{
            position: 'absolute',
            inset: 0,
            opacity: hovered ? 0 : 1,
            transition: 'opacity 300ms ease',
          }}
        >
          <ArrowDefault color={iconColor} />
        </span>
        <span
          style={{
            position: 'absolute',
            inset: 0,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
        >
          <ArrowHovered color={iconColor} />
        </span>
      </div>
    </a>
  );
};
