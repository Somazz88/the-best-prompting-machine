import pandas as pd
pd.set_option('display.width',250);pd.set_option('display.max_columns',20)
d=pd.read_csv('orders.csv')
print(d[pd.to_numeric(d.amount_cny,errors='coerce').isna()][['order_id','product','qty','amount_cny','status']])
print(d[d.qty>=4][['order_id','user_id','product','qty','amount_cny','status','channel']])
print(d[d.product=='礼盒装'].assign(u=lambda x:x.amount_cny.where(pd.to_numeric(x.amount_cny,errors='coerce').notna())).query('u.isna()' ) if False else '')
print(d.user_id[~d.user_id.str.match(r'^U\d+$')].value_counts())
