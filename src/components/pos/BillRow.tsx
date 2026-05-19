import {
  type BaseSyntheticEvent,
  useState
} from "react";
import { useOrderContext } from "../../lib/hooks/useOrder";

export interface IBillSingleRowData {
  product: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface ISingleRowBill{ 
  idx: number,
}

export const SingleRowBill = ({idx,}: Readonly<ISingleRowBill>) => {
  const {handleRemoveRowButtonClick, billRows} = useOrderContext();

  const [row, setRow] = useState<IBillSingleRowData>(billRows[idx])

  return (
    <>
      <div className="flex gap-5 items-center border-b border-b-gray-200 py-3">
        <input
          type="text"
          defaultValue={row.product}
          onChange={(e: BaseSyntheticEvent) => {
            setRow({
              ...row,
              product: e.target.value,
            });
          }}
          className="w-full shadow p-2 bg-white border border-gray-200 rounded-md"
          placeholder="Enter product Name..."
        />
        <input
          type="number"
          min={1}
          onChange={(e: BaseSyntheticEvent) => {
            setRow({
              ...row,
              quantity: +e.target.value,
            });
          }}
          className="w-20 shadow p-2 bg-white border border-gray-200 rounded-md"
          placeholder="1"
        />
        <span className="text-lg font-semibold w-60">Npr. {row.rate}</span>
        <span className="text-lg font-semibold w-60">
          Npr. {row.rate * row.quantity}
        </span>
        <button
          type="button"
          onClick={(e: BaseSyntheticEvent) => {
            e.preventDefault();
            handleRemoveRowButtonClick(idx)
          }}
          className="w-10 text-white bg-red-800 rounded-full flex justify-center items-center "
        >
          X
        </button>
      </div>
    </>
  );
};