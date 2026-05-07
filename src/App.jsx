import { useState } from "react";
import Manager from './components/Manager';
import './App.css';

function App(){
  const [name, setName]=useState('');
  const [imgUrl, setImgUrl]=useState('');
  const [stockAmount, setStockAmount]=useState('');
  const [notice, setNotice]=useState('');

  const [productList, setProductList]=useState([
    {
      id: 1,
      name: '초간편 감자전 믹스',
      imgUrl: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSiBkEc1LHsz-paiKzYYorS5C51T-yax6K_y6PP_Fuv1QP7Z68rmsHdv8dxDPMmXUwluAFxurCDxzb25PIvopuOtAd-XwX9DgTLMkWoqgEGwgscQhrwlbI-2bPI_yUo3Ka80-78irg&usqp=CAc',
      stockAmount: 28,
      sellAmount: 10,
      notice: '유통기한 : 2026.11.29'
    }
  ]);

  const addProduct=()=>{
    if(!name || !stockAmount){
      alert('상품명과 재고 수량을 입력해주세요');
      return;
    }

    const newProduct={
      id: Date.now(),
      name: name,
      imgUrl: imgUrl || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp9ghdqd6p9DROCTafgNZ0bQDXZgEpq_Fw7Q&s',
      stockAmount: Number(stockAmount),
      sellAmount: 0,
      notice: ''
    };

    setProductList([...productList, newProduct]);
    setName('');
    setImgUrl('');
    setStockAmount('');
    setNotice('');
  }

  const deleteProduct=(targetId)=>{
    setProductList(productList.filter((product)=> product.id !== targetId));
  };

  const updateSellProuct=(targetId, sellProduct)=>{
    setProductList(productList.map((product)=>{
      if(product.id===targetId){
        const newSellAmount=Math.min(product.stockAmount, product.sellAmount+Number(sellProduct));
        return{...product, sellAmount: newSellAmount}
      }
      return product;
    }));
  }

  const updateNotice=(targetId, newNotice)=>{
    setProductList(productList.map((product)=>{
      if(product.id===targetId) {
        return{...product, notice: newNotice};
      }
      return product;
    }));
  }

  return(
    <div className="app_wrap">
      <h2>📠 STU 매장 관리 프로그램</h2>
      <div className="input_box">
        <input type="text"
          placeholder="상품명"
          value={name}
          onChange={(e=>setName(e.target.value))}
        />
        <input type="text"
          placeholder="이미지 URL (선택)"
          value={imgUrl}
          onChange={(e=>setImgUrl(e.target.value))}
        />
        <input type="number"
          placeholder="재고수량"
          value={stockAmount}
          onChange={(e=>setStockAmount(e.target.value))}
        />
        <input type="text"
          placeholder="전달사항"
          value={notice}
          onChange={(e=>setNotice(e.target.value))}
        />
        <button onClick={addProduct}>등록하기</button>
      </div>

      <div className="product_board">
        {productList.map((product)=>(
          <Manager
            key={product.id}
            data={product}
            onDelete={deleteProduct}
            onUpdateAmount={updateSellProuct}
            onUpdateNotice={updateNotice}
          />
        ))}
      </div>
    </div>
  )
}

export default App;