"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";

const QuantityBox = () => {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-md border border-slate-200">
        <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease" className="grid h-11 w-11 place-items-center hover:text-primary">
          <Minus size={16} />
        </button>
        <span className="w-10 text-center font-semibold text-navy">{qty}</span>
        <button onClick={() => setQty(qty + 1)} aria-label="Increase" className="grid h-11 w-11 place-items-center hover:text-primary">
          <Plus size={16} />
        </button>
      </div>
      <button className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-navy">
        <ShoppingCart size={16} /> Add To Cart
      </button>
    </div>
  );
};

export default QuantityBox;
