import pandas as pd,sys
sys.stdout.reconfigure(encoding='utf-8')
pd.set_option('display.width',200)
d=pd.read_csv('orders.csv',encoding='utf-8',thousands=',')
d['amount_cny']=pd.to_numeric(d.amount_cny)
n0=len(d)
d=d.drop_duplicates(); print('dedup',n0-len(d))
t=d[(d.user_id=='staff_test')|d.remark.notna()]; print('test',len(t), t.amount_cny.sum())
d=d.drop(t.index)
d['dt']=pd.to_datetime(d.created_at); d['m']=d.dt.dt.strftime('%Y-%m')
print(d.groupby(['m','status']).agg(n=('order_id','count'),amt=('amount_cny','sum')).unstack(0))
def rep(m,days):
    x=d[d.m==m]; p=x[x.status=='paid']
    print('==',m,'orders',len(x),'paid',len(p),'rev',p.amount_cny.sum(),'AOV',round(p.amount_cny.sum()/len(p),1),'buyers',p.user_id.nunique(),'units',p.qty.sum(),'daily',round(p.amount_cny.sum()/days,0))
    print('refund amt',x[x.status=='refunded'].amount_cny.sum(),'cancel',x[x.status=='cancelled'].amount_cny.sum(),'pending',x[x.status=='pending_payment'].amount_cny.sum())
    print(p.groupby('product').agg(n=('qty','size'),units=('qty','sum'),rev=('amount_cny','sum')).sort_values('rev',ascending=False).assign(share=lambda t:(t.rev/t.rev.sum()*100).round(1)))
    print(p.groupby('channel').agg(n=('qty','size'),rev=('amount_cny','sum')).sort_values('rev',ascending=False).assign(share=lambda t:(t.rev/t.rev.sum()*100).round(1),aov=lambda t:(t.rev/t.n).round(0)))
    print(p.groupby(p.dt.dt.date).amount_cny.sum().sort_values(ascending=False).head(3))
    print(p.groupby(p.dt.dt.isocalendar().week).amount_cny.agg(['count','sum']))
rep('2026-11',30);rep('2026-12',14)
# Nov 1-14 like for like
x=d[(d.m=='2026-11')&(d.dt.dt.day<=14)&(d.status=='paid')];print('Nov1-14',len(x),x.amount_cny.sum())
x=d[(d.m=='2026-12')&(d.status=='paid')];print(x.dt.dt.day.max())
# refund rate by product/channel Dec
for m in ['2026-11','2026-12']:
    y=d[d.m==m]; print(m,y.groupby('channel').status.apply(lambda s:(s=='refunded').mean().round(3)).to_dict(), y.groupby('product').status.apply(lambda s:(s=='refunded').mean().round(3)).to_dict())
print(d[d.status=='pending_payment'][['order_id','created_at','amount_cny']])
print(d[(d.m=='2026-12')&(d.qty>=4)][['order_id','user_id','product','qty','amount_cny','status']])
x=d[(d.m=='2026-11')&(d.dt.dt.day<=14)&(d.status=='paid')];print(x.groupby('channel').amount_cny.sum(), x.groupby('product').amount_cny.sum())
