import { Heading } from "../ui/typography/Headings";
import { useOrderContext } from "../../lib/hooks/useOrder";
import { type IBillSingleRowData } from "./BillRow";

export default function CalculationBlock() {
  const { billRows, handleAddMoreButtonClick, discount, handleDiscountChange } = useOrderContext();

  const subTotal = billRows.reduce((acc: number, row: IBillSingleRowData) => acc + (Number(row.rate) * Number(row.quantity)), 0)
  const tax = (subTotal - discount) * 0.13;
  const totalAmt = (subTotal - discount) + tax;

  
  return (
    <>
      <div className="w-full">
        <button
          type="button"
          onClick={handleAddMoreButtonClick}
          className="w-full bg-teal-900 text-white flex justify-center items-center rounded-md p-2 hover:cursor-pointer transition hover:scale-103 hover:bg-teal-950"
        >
          + Add Product
        </button>
      </div>
      <div className="w-full">
        <Heading className="text-2xl!">Billing</Heading>
      </div>
      <section className="flex flex-col gap-3">
        <div className="flex w-full gap-5 justify-between border-b border-gray-200">
          <strong>Sub Total(Npr. ): </strong>
          <p className="text-lg font-semibold">{subTotal}</p>
        </div>
        <div className="flex w-full gap-5 justify-between border-b pb-3 border-gray-200 items-center">
          <strong>Discount(Npr.): </strong>
          {/* <p className="text-lg font-semibold"> */}
          <input
            type="number"
            min={0}
            defaultValue={discount}
            onChange={handleDiscountChange}
            className="w-1/3 shadow p-1 bg-white border border-gray-200 rounded-md"
            placeholder="1"
          />
          {/* </p> */}
        </div>
        <div className="flex w-full gap-5 justify-between">
          <strong>Tax(13%): </strong>
          <p className="text-lg font-semibold">Npr. {tax.toFixed(2)}</p>
        </div>
        <div className="flex w-full gap-5 justify-between border-t items-center">
          <strong>Grand Total(Npr. ): </strong>
          <p className="text-lg font-semibold">Npr. {totalAmt.toFixed(2)}</p>
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <input
          type="search"
          className="w-full shadow p-2 bg-white border border-gray-200 rounded-md"
          placeholder="Enter Customer's Name..."
        />

        <button className="w-full bg-orange-700 text-white flex items-center justify-center p-2 rounded-md">
          Proceed To Pay
        </button>
      </section>
    </>
  );
}