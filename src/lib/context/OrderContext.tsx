import { createContext, type BaseSyntheticEvent } from "react";

export interface ISingleOrderRow {
  product: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface IOrderContext {
  billRows: Array<ISingleOrderRow>;
  discount: number;
  handleAddMoreButtonClick: (e: BaseSyntheticEvent) => void;
  handleRemoveRowButtonClick: (idx: number) => void;
  handleDiscountChange: (e:BaseSyntheticEvent) => void;
}


// default or fallback
const OrderContext = createContext<IOrderContext>({
  billRows: [{ product: "", quantity: 1, rate: 0, total: 0 }],
  discount: 0,
  handleAddMoreButtonClick: () => {},
  handleRemoveRowButtonClick: ()=>{},
  handleDiscountChange: () => {}
});


export default OrderContext