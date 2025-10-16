import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Dashboard() {
  const [merchants, setMerchants] = useState([])
  const router = useRouter()

  useEffect(()=>{
    const fetchMerchants = async ()=>{
      const { data, error } = await supabase.from('merchants').select('*').order('created_at', {ascending:false})
      if (error) { console.error(error); return; }
      setMerchants(data || [])
    }
    fetchMerchants()
  },[])

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-teal-700 mb-4">管理后台 - 商家管理</h2>
      <Link href="/admin/merchants"><button className="bg-teal-600 text-white px-4 py-2 rounded">新增/编辑商家</button></Link>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {merchants.map((m)=>(
          <div key={m.id} className="p-4 border rounded bg-white">
            <h3 className="font-semibold">{m.name}</h3>
            <p className="text-sm">📍 {m.address}</p>
            <p className="text-sm">📞 {m.phone}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
