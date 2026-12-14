import pandas as pd
pd.set_option('display.width',250);pd.set_option('display.max_columns',20)
d=pd.read_csv('orders.csv',thousands=',')
print(len(d))
d['t']=pd.to_datetime(d.created_at)
n0=len(d)
test=d[d.user_id=='staff_test'];print('test',len(test),test.amount_cny.sum(), test.status.tolist())
d=d[d.user_id!='staff_test']
dup=d.duplicated().sum();d=d.drop_duplicates();print('dup',dup,len(d))
d['m']=d.t.dt.strftime('%Y-%m')
print(d.groupby(['m','status']).agg(n=('order_id','count'),amt=('amount_cny','sum')).unstack(0))
print(d.groupby('m').t.agg(['min','max']))
for m in ['2026-11','2026-12']:
    x=d[d.m==m];p=x[x.status=='paid']
    print(m,'orders',len(x),'paid',len(p),'rev',p.amount_cny.sum(),'AOV',round(p.amount_cny.mean(),1),'buyers',p.user_id.nunique(),'units',p.qty.sum())
    r=x[x.status=='refunded'];print(' refunded',len(r),r.amount_cny.sum(),'rate',round(len(r)/(len(p)+len(r)),3))
    print(p.groupby('product').agg(n=('qty','count'),units=('qty','sum'),rev=('amount_cny','sum')).sort_values('rev',ascending=False))
    print(p.groupby('channel').agg(n=('qty','count'),rev=('amount_cny','sum')).sort_values('rev',ascending=False))
    print(x.groupby('channel').status.apply(lambda s:(s=='refunded').mean()).round(3).to_dict())
dec=d[(d.m=='2026-12')&(d.status=='paid')]
print(dec.groupby(dec.t.dt.day).amount_cny.sum().to_dict())
nov=d[(d.m=='2026-11')&(d.status=='paid')]
print(nov.groupby(nov.t.dt.day).amount_cny.sum().to_dict())
# same-period comparison Nov 1-14
n14=nov[nov.t.dt.day<=14];print('nov1-14',n14.amount_cny.sum(),len(n14))
# refunds by product dec
x=d[d.m=='2026-12'];print(x[x.status=='refunded'].groupby('product').size(), x[x.status=='pending_payment'][['order_id','created_at','amount_cny']])
# big orders
print(dec[dec.qty>=4][['order_id','qty','amount_cny','channel']]); 
# repeat buyers dec
print(dec.user_id.value_counts().head(5))
# 礼盒装 share
print(dec.groupby('product').amount_cny.sum()/dec.amount_cny.sum())
