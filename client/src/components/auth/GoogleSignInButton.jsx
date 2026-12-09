import { useNavigate } from 'react-router-dom';

const GOOGLE_ICON =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/icons/google.svg';

export default function GoogleSignInButton({
  label = 'Continue with Google',
  compact = false,
  className = '',
}) {
  const navigate = useNavigate();

  return (
    <div className={compact ? '' : 'w-full'}>
      <button
        type="button"
        onClick={() => navigate('/signup')}
        className={
          className ||
          'flex h-11 w-full items-center justify-center gap-2.5 rounded border border-[#c9c9c9] bg-white px-3 text-[15px] font-medium text-[#181818] transition-colors hover:border-[#0176d3]/50 hover:bg-[#eaf5fe]'
        }
      >
        <img src={GOOGLE_ICON} alt="" className="h-[18px] w-[18px] shrink-0 object-contain" />
        <span className="truncate">{label}</span>
      </button>
    </div>
  );
}
