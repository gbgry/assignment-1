import { useState, type ReactNode, type BaseSyntheticEvent } from "react"
import OrderContext, { type ISingleOrderRow } from "../context/OrderContext"

const OrderProvider = ({children}: Readonly<{children: ReactNode}>) => {
  const [billRows, setBillRows] = useState<Array<ISingleOrderRow>>([
    { product: "", quantity: 1, rate: 0, total: 0 }
  ])
  const [discount, setDiscount] = useState<number>(0);

  const handleAddMoreButtonClick = (e: BaseSyntheticEvent) => {
    e.preventDefault();
    setBillRows([
      ...billRows,
      { product: "", quantity: 1, rate: 0, total: 0 },
    ]);
  };

  const handleRemoveRowButtonClick = (idx: number) => {
    let rows = [...billRows];
    rows.splice(idx, 1);

    if (rows.length <= 0) {
      rows = [{ product: "", quantity: 1, rate: 0, total: 0 }];
    }

    setBillRows([...rows]);
  };

  const handleDiscountChange = (e) => {
    setDiscount(+e.target.value);
  };


  return (
    <OrderContext.Provider
      value={{
        billRows: billRows,
        discount: discount,
        handleAddMoreButtonClick,
        handleRemoveRowButtonClick,
        handleDiscountChange,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider