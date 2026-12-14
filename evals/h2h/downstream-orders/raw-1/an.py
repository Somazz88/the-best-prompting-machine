import pandas as pd
d=pd.read_csv('orders.csv')
print(d.channel.value_counts());print(d['product'].value_counts())
print(d.remark.value_counts())
print(d.created_at.min(),d.created_at.max())
bad=d[pd.to_numeric(d.amount_cny,errors='coerce').isna()];print(bad)
d['amt']=pd.to_numeric(d.amount_cny,errors='coerce')
print(d.amt.describe());print(d.qty.value_counts())
print(d[d.amt<=0])
print(d[d.order_id.duplicated(keep=False)].sort_values('order_id'))
d['unit']=d.amt/d.qty
print(d.groupby('product').unit.agg(['min','median','max','count']))
print(d.user_id.nunique())
