async function submitOrder(customer, delivery){
  const items=getCart();
  if(!items.length) throw new Error('Panier vide');
  const subtotal=cartSubtotal();
  const shipping=Number(delivery && delivery.price || 0);
  const order={
    orderId:'AW-'+Date.now(),
    createdAt:new Date().toISOString(),
    customer,
    delivery:{type:delivery.type,label:delivery.label,price:shipping,officeName:delivery.officeName||''},
    items,
    subtotal,
    shipping,
    total:subtotal+shipping,
    paymentMethod:'Paiement à la livraison',
    status:'Nouveau'
  };
  await window.ArtwearStore.saveOrder(order);
  if(window.ArtwearAnalytics) ArtwearAnalytics.purchase(order);
  return order;
}
