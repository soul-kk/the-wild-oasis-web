'use client';
import { useFormStatus } from 'react-dom';

//SubmitButton 必须是 <form> 的子组件（后代）
//如果页面上有多个 form，每个 form 内的 SubmitButton 只会响应自己所在的那个 form，互不干扰。
function SubmitButton({ children, pendingLabel }) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      className="bg-accent-500 px-8 py-4 font-semibold text-primary-800 transition-all hover:bg-accent-600 disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export default SubmitButton;
