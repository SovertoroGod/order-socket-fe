import React, { useState } from 'react';

interface OrderFormProps {
    onSubmit: (item: string) => Promise<void>;
  onError: (msg: string) => void;
}

const OrderForm = ({onSubmit, onError}: OrderFormProps) => {
    const [item, setItem] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async(e:React.FormEvent)=>{
        e.preventDefault();
        const trimmed = item.trim();
        if(!trimmed) return;

        setSubmitting(true);
        try{
            await onSubmit(trimmed)
        } catch(error){
            onError((error as Error).message)
        } finally{
            setSubmitting(false);
        }
    }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        placeholder="Enter menu item (e.g., Iced Matcha, Spicy Ramen)..."
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-xs focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
      />
      <button
        type="submit"
        disabled={submitting || !item.trim()}
        className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? 'Adding...' : 'Create Order'}
      </button>
    </form>
  )
}

export default OrderForm