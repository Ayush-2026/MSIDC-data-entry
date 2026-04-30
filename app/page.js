"use client";
import { useState, useEffect, useRef } from "react";

// ─── Sheet configurations with sections and fields ─────────────────────────────
const TABS = [
  {
    name: "Project Details", icon: "📋", sections: [
      { title: "Project Details", color: "#0f4c75", fields: [
        {k:"pd_sr_no",l:"Sr.No.",n:1},{k:"pd_project_code",l:"Project Code",n:2},{k:"pd_package",l:"Package",n:3},
        {k:"pd_region",l:"Region",n:4},{k:"pd_district",l:"District",n:5},{k:"pd_passing_through",l:"Passing through",n:6},
        {k:"pd_audit_group",l:"Audit Group No.",n:7},{k:"pd_project_name",l:"Project Name",n:8},
        {k:"pd_abbr_name",l:"Abbreviated Project Name",n:9},{k:"pd_loa_date",l:"LOA Date",n:10},
        {k:"pd_loa_amount",l:"LOA Amount (Cr)",n:11},{k:"pd_agreement_date",l:"Agreement Sign Date",n:12},
        {k:"pd_appointed_date",l:"Appointed Date",n:13}
      ]},
      { title: "JV Details", color: "#5b2c6f", fields: [
        {k:"pd_jv_memo_date",l:"Joint Memorandum Date",n:14},{k:"pd_lead_partner_name",l:"Lead Partner Name",n:15},
        {k:"pd_lead_partner_pct",l:"Lead Partner %",n:16},{k:"pd_jv_partner_name",l:"JV Partner Name",n:17},
        {k:"pd_jv_partner_pct",l:"JV Partner %",n:18}
      ]},
      { title: "Compliance", color: "#0e6655", fields: [
        {k:"pd_pan",l:"PAN",n:19},{k:"pd_gst",l:"GST",n:20},{k:"pd_msme",l:"MSME Certificate",n:21}
      ]},
      { title: "Schedules (A-T)", color: "#9a7d0a", fields:
        "ABCDEFGHIJKLMNOPQRST".split("").map((c,i)=>({k:`pd_sch_${c.toLowerCase()}`,l:c,n:22+i}))
      },
      { title: "PBG 1", color: "#922b21", fields: [
        {k:"pd_pbg1_number",l:"BG Number",n:42},{k:"pd_pbg1_amount",l:"Amount (Cr)",n:43},
        {k:"pd_pbg1_valid",l:"Valid Upto",n:44},{k:"pd_pbg1_bank",l:"Bank Name",n:45},{k:"pd_pbg1_branch",l:"Branch Name",n:46}
      ]},
      { title: "PBG 2", color: "#c0392b", fields: [
        {k:"pd_pbg2_number",l:"BG Number",n:47},{k:"pd_pbg2_amount",l:"Amount (Cr)",n:48},
        {k:"pd_pbg2_valid",l:"Valid Upto",n:49},{k:"pd_pbg2_bank",l:"Bank Name",n:50},{k:"pd_pbg2_branch",l:"Branch Name",n:51}
      ]},
      { title: "Labour License", color: "#1a5276", fields: [
        {k:"pd_ll_no",l:"License No.",n:52},{k:"pd_ll_labours",l:"No. of Labours",n:53},{k:"pd_ll_valid",l:"Valid Upto",n:54}
      ]},
      { title: "CAR Insurance", color: "#117864", fields: [
        {k:"pd_car_policy",l:"Policy No",n:55},{k:"pd_car_date",l:"Policy Date",n:56},{k:"pd_car_amount",l:"Policy Amount",n:57},
        {k:"pd_car_premium",l:"Premium Paid",n:58},{k:"pd_car_premium_date",l:"Date of Premium Paid",n:59},
        {k:"pd_car_expiry",l:"Expiry Date",n:60},{k:"pd_car_renewal",l:"Renewal Date",n:61}
      ]},
      { title: "Employee Compensation", color: "#6c3483", fields: [
        {k:"pd_ec_policy",l:"Policy No",n:62},{k:"pd_ec_date",l:"Policy Date",n:63},{k:"pd_ec_amount",l:"Policy Amount",n:64},
        {k:"pd_ec_premium",l:"Premium Paid",n:65},{k:"pd_ec_premium_date",l:"Date of Premium Paid",n:66},
        {k:"pd_ec_expiry",l:"Expiry Date",n:67},{k:"pd_ec_renewal",l:"Renewal Date",n:68}
      ]},
      { title: "Defect Liability Period", color: "#1b4f72", fields: [
        {k:"pd_dlp_stretch",l:"Stretch",n:69},{k:"pd_dlp_date",l:"Date",n:70}
      ]}
    ]
  },
  {
    name: "Project Team", icon: "👥", sections: [
      { title: "Basic Info", color: "#0f4c75", fields: [
        {k:"pt_sr_no",l:"Sr. No",n:1},{k:"pt_project_code",l:"Project Code",n:2},{k:"pt_package",l:"Package",n:3},
        {k:"pt_region",l:"Region",n:4},{k:"pt_district",l:"District",n:5},{k:"pt_passing_through",l:"Passing Through",n:6}
      ]},
      { title: "DPR Consultant", color: "#2874a6", fields: [
        {k:"pt_dpr_name",l:"Name",n:7},{k:"pt_dpr_address",l:"Address",n:8},{k:"pt_dpr_contact_person",l:"Auth Contact Person",n:9},
        {k:"pt_dpr_aadhar",l:"Aadhar No",n:10},{k:"pt_dpr_contact",l:"Contact No",n:11}
      ]},
      { title: "EPC Firm", color: "#1a5276", fields: [
        {k:"pt_epc_name",l:"Name",n:12},{k:"pt_epc_address",l:"Address",n:13},{k:"pt_epc_contact_person",l:"Auth Contact Person",n:14},
        {k:"pt_epc_aadhar",l:"Aadhar No",n:15},{k:"pt_epc_contact",l:"Contact No",n:16}
      ]},
      { title: "Design Consultant", color: "#5b2c6f", fields: [
        {k:"pt_dc_name",l:"Name",n:17},{k:"pt_dc_address",l:"Address",n:18},{k:"pt_dc_contact_person",l:"Auth Contact Person",n:19},
        {k:"pt_dc_aadhar",l:"Aadhar No",n:20},{k:"pt_dc_contact",l:"Contact No",n:21}
      ]},
      { title: "Safety Consultant", color: "#922b21", fields: [
        {k:"pt_sc_name",l:"Name",n:22},{k:"pt_sc_address",l:"Address",n:23},{k:"pt_sc_contact_person",l:"Auth Contact Person",n:24},
        {k:"pt_sc_aadhar",l:"Aadhar No",n:25},{k:"pt_sc_contact",l:"Contact No",n:26}
      ]},
      { title: "Proof Consultant", color: "#0e6655", fields: [
        {k:"pt_pc_expertise",l:"Expertise",n:27},{k:"pt_pc_name",l:"Name",n:28},{k:"pt_pc_address",l:"Address",n:29},
        {k:"pt_pc_aadhar",l:"Aadhar No",n:30},{k:"pt_pc_contact",l:"Contact No.",n:31}
      ]},
      { title: "Authority Engineer (AE)", color: "#9a7d0a", fields: [
        {k:"pt_ae_name",l:"Name",n:32},{k:"pt_ae_abbr",l:"Abbr Name",n:33},{k:"pt_ae_address",l:"Address",n:34},
        {k:"pt_ae_contact_person",l:"Auth Contact Person",n:35},{k:"pt_ae_aadhar",l:"Aadhar No",n:36},{k:"pt_ae_contact",l:"Contact No",n:37}
      ]},
      { title: "ITF", color: "#117864", fields: [
        {k:"pt_itf_name",l:"Name",n:38},{k:"pt_itf_abbr",l:"Abbr Name",n:39},{k:"pt_itf_address",l:"Address",n:40},
        {k:"pt_itf_contact_person",l:"Auth Contact Person",n:41},{k:"pt_itf_aadhar",l:"Aadhar No",n:42},{k:"pt_itf_contact",l:"Contact No",n:43}
      ]},
      { title: "Utility Shifting Contractor", color: "#c0392b", fields: [
        {k:"pt_usc_name",l:"Name",n:44},{k:"pt_usc_abbr",l:"Abbr Name",n:45},{k:"pt_usc_address",l:"Address",n:46},
        {k:"pt_usc_contact_person",l:"Auth Contact Person",n:47},{k:"pt_usc_aadhar",l:"Aadhar No",n:48},{k:"pt_usc_contact",l:"Contact No",n:49}
      ]},
      { title: "SE & EE", color: "#1b4f72", fields: [
        {k:"pt_se_name",l:"SE Name",n:50},{k:"pt_se_contact",l:"SE Contact No",n:51},
        {k:"pt_ee_name",l:"EE Name",n:52},{k:"pt_ee_contact",l:"EE Contact No",n:53}
      ]}
    ]
  },
  {
    name: "Documentation status", icon: "📄", sections: [
      { title: "Basic Info", color: "#0f4c75", fields: [
        {k:"ds_sr_no",l:"Sr. No",n:1},{k:"ds_project_code",l:"Project Code",n:2},{k:"ds_package",l:"Package",n:3},{k:"ds_region",l:"Region",n:4}
      ]},
      { title: "Documentation Status", color: "#2874a6", fields: [
        {k:"ds_qap",l:"Quality Assurance Plan",n:5},{k:"ds_cl_marking",l:"C.L. Marking",n:6},
        {k:"ds_topo_survey",l:"Topographical Survey",n:7},{k:"ds_benchmark",l:"Benchmark - GTS Referred",n:8},
        {k:"ds_ogl",l:"O.G.L. Recording",n:9},{k:"ds_tree_survey",l:"Tree Survey",n:10},
        {k:"ds_utility_survey",l:"Utility Survey",n:11},{k:"ds_env_plan",l:"Environment Management Plan",n:12},
        {k:"ds_traffic_plan",l:"Traffic Diversion Plan",n:13},{k:"ds_storm_water",l:"Storm Water with Catchment Plan",n:14},
        {k:"ds_junction_plan",l:"Junction Plan",n:15},{k:"ds_safety_plan",l:"Safety Plan",n:16},
        {k:"ds_source_approvals",l:"Source Approvals",n:17},{k:"ds_mix_designs",l:"Mix Designs",n:18},
        {k:"ds_housekeeping",l:"House Keeping Plan",n:19}
      ]},
      { title: "P&P and Drawings (Yes/No)", color: "#5b2c6f", fields: [
        {k:"ds_road_pp",l:"Road P&P",n:20},{k:"ds_drainage_pp",l:"Drainage P&P",n:21},
        {k:"ds_mjb",l:"MJB (GAD & Detailed drg.)",n:22},{k:"ds_mnb",l:"MNB (GAD & Detailed drg.)",n:23},
        {k:"ds_box_culvert",l:"Box Culvert",n:24},{k:"ds_slab_culvert",l:"Slab Culvert",n:25},
        {k:"ds_hpc",l:"HPC (GAD)",n:26},{k:"ds_retaining",l:"Retaining Walls",n:27},{k:"ds_toe",l:"Toe Walls",n:28},
        {k:"ds_rcc_drain",l:"RCC Drain",n:29},{k:"ds_work_plan",l:"Work Plan",n:30},{k:"ds_drone",l:"Drone Survey 360",n:31},
        {k:"ds_scada",l:"SCADA",n:32},{k:"ds_mpr",l:"MPR",n:33},{k:"ds_contractor_upload",l:"Uploaded by Contractor",n:34},
        {k:"ds_itf_upload",l:"Uploaded by ITF",n:35}
      ]}
    ]
  },
  {
    name: "Milestone Details", icon: "🏁", sections: [
      { title: "Milestone Details", color: "#0f4c75", fields: [
        {k:"md_milestone",l:"Project Milestone",n:1},{k:"md_description",l:"Description (Days)",n:2},
        {k:"md_planned_progress",l:"Planned Financial Progress (%)",n:3},{k:"md_scheduled_date",l:"Scheduled Date",n:4},
        {k:"md_actual_physical",l:"Actual Physical Progress (%)",n:5},{k:"md_actual_financial",l:"Actual Financial Progress (%)",n:6},
        {k:"md_delayed",l:"Delayed Milestone (Days)",n:7},{k:"md_reason",l:"Reason for Delay",n:8},
        {k:"md_catchup",l:"Catch up Program",n:9},{k:"md_final",l:"Final Milestone",n:10},{k:"md_remarks",l:"Remarks",n:11}
      ]}
    ]
  },
  {
    name: "Other Cost", icon: "💰", sections: [
      { title: "Cost Details", color: "#0f4c75", fields: [
        {k:"oc_epc_cost",l:"EPC Cost",n:1},{k:"oc_ae_pct",l:"AE Cost (%)",n:2},{k:"oc_ae_remarks",l:"AE Remarks",n:3},
        {k:"oc_itf_amount",l:"ITF Amount",n:4},{k:"oc_itf_pct",l:"ITF (%)",n:5},{k:"oc_itf_remarks",l:"ITF Remarks",n:6},
        {k:"oc_furniture_pct",l:"Road Furniture (%)",n:7},{k:"oc_furniture_remarks",l:"Road Furniture Remarks",n:8},
        {k:"oc_utility_pct",l:"Utility Cost (%)",n:9},{k:"oc_utility_remarks",l:"Utility Remarks",n:10},{k:"oc_total",l:"Total Cost",n:11}
      ]}
    ]
  },
  {
    name: "Mobilization - Machinery - Othe", icon: "🚜", displayName: "Machinery", sections: [
      { title: "Mobilisation - Machinery", color: "#0f4c75", fields: [
        {k:"mm_sr_no",l:"Sr. No",n:1},{k:"mm_project_code",l:"Project Code",n:2},{k:"mm_package",l:"Package",n:3},
        {k:"mm_region",l:"Region",n:4},{k:"mm_particulars",l:"Particulars",n:5},{k:"mm_rfp_nos",l:"As per RFP (Nos.)",n:6},
        {k:"mm_actual_nos",l:"As per Actual (Nos.)",n:7},{k:"mm_remark",l:"Remark",n:8}
      ]}
    ]
  },
  {
    name: "Mobilization Manpower", icon: "👷", sections: [
      { title: "Basic Info", color: "#0f4c75", fields: [
        {k:"mp_sr_no",l:"Sr. No",n:1},{k:"mp_project_code",l:"Project Code",n:2},{k:"mp_package",l:"Package",n:3},{k:"mp_region",l:"Region",n:4}
      ]},
      { title: "Contractor Staff", color: "#922b21", fields: [
        {k:"mp_c_designation",l:"Designation",n:5},{k:"mp_c_agreement",l:"As per Agreement",n:6},{k:"mp_c_actual",l:"Actual Deployed",n:7}
      ]},
      { title: "AE Key Professional", color: "#2874a6", fields: [
        {k:"mp_ae_designation",l:"Designation",n:8},{k:"mp_ae_agreement",l:"As per Agreement",n:9},{k:"mp_ae_actual",l:"Actual Deployed",n:10}
      ]},
      { title: "ITF Key Experts", color: "#117864", fields: [
        {k:"mp_itf_designation",l:"Designation",n:11},{k:"mp_itf_agreement",l:"As per Agreement",n:12},{k:"mp_itf_actual",l:"Actual Deployed",n:13}
      ]}
    ]
  },
  {
    name: "Incumbancy Details", icon: "🏛️", sections: [
      { title: "Basic Info", color: "#0f4c75", fields: [
        {k:"id_sr_no",l:"Sr. No",n:1},{k:"id_project_code",l:"Project Code",n:2},{k:"id_package",l:"Package",n:3},
        {k:"id_region",l:"Region",n:4},{k:"id_particulars",l:"Particulars",n:5}
      ]},
      { title: "Officials Details", color: "#5b2c6f", fields: [
        {k:"id_org_name",l:"Organization Name",n:6},{k:"id_person_name",l:"Person Name",n:7},
        {k:"id_designation",l:"Designation",n:8},{k:"id_period_from",l:"Period - From",n:9},
        {k:"id_period_to",l:"Period - To",n:10},{k:"id_remark",l:"Remark",n:11}
      ]}
    ]
  },
  {
    name: "ITF Progress", icon: "🔬", sections: [
      { title: "ITF Progress Details", color: "#0f4c75", fields: [
        {k:"itf_sr_no",l:"Sr. No",n:1},{k:"itf_project_code",l:"Project Code",n:2},{k:"itf_package",l:"Package",n:3},
        {k:"itf_region",l:"Region",n:4},{k:"itf_field_tests",l:"Field Tests Conducted",n:5},
        {k:"itf_lab_tests",l:"Lab Tests Conducted",n:6},{k:"itf_results_updates",l:"Results Updates",n:7},
        {k:"itf_results_abstract",l:"Results Abstract",n:8}
      ]}
    ]
  },
  {
    name: "Audit Details", icon: "🔍", sections: [
      { title: "Audit Progress Details", color: "#0f4c75", fields: [
        {k:"ad_sr_no",l:"Sr.No.",n:1},{k:"ad_project_code",l:"Project Code",n:2},{k:"ad_package",l:"Package",n:3},
        {k:"ad_district",l:"District",n:4},{k:"ad_region",l:"Region",n:5},{k:"ad_project_name",l:"Project Name",n:6},
        {k:"ad_group_no",l:"Group No.",n:7},{k:"ad_audit_type",l:"Audit Type",n:8},{k:"ad_audited_by",l:"Audited By",n:9},
        {k:"ad_audit_date",l:"Audit Date",n:10},{k:"ad_non_compliances",l:"Non Compliances",n:11},
        {k:"ad_compliances",l:"Compliances",n:12},{k:"ad_closure_date",l:"Audit Closure Date",n:13}
      ]}
    ]
  },
  {
    name: "Auditor Progress", icon: "✅", sections: [
      { title: "Auditor Progress Details", color: "#0f4c75", fields: [
        {k:"ap_sr_no",l:"Sr. No",n:1},{k:"ap_project_code",l:"Project Code",n:2},{k:"ap_package",l:"Package",n:3},
        {k:"ap_region",l:"Region",n:4},{k:"ap_audit_date",l:"Date of Audit",n:5},
        {k:"ap_submission_date",l:"Report Submission Date",n:6},{k:"ap_compliance_mode",l:"Compliance Mode",n:7},
        {k:"ap_closure",l:"Closure of Audit",n:8}
      ]}
    ]
  }
];

const allFields = (tab) => tab.sections.flatMap(s => s.fields);
const emptyForm = (tab) => { const o = {}; allFields(tab).forEach(f => o[f.k] = ""); return o; };

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [view, setView] = useState("form");
  const [form, setForm] = useState(emptyForm(TABS[0]));
  const [expanded, setExpanded] = useState({0:true});
  const [submitting, setSubmitting] = useState(false);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const topRef = useRef(null);

  const tab = TABS[activeTab];
  const fields = allFields(tab);

  const showToast = (msg, type="ok") => { setToast({msg,type}); setTimeout(()=>setToast(null),3500); };

  const switchTab = (i) => {
    setActiveTab(i); setView("form"); setForm(emptyForm(TABS[i]));
    setExpanded({0:true}); setEntries([]);
  };

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const r = await fetch(`/api/entries?sheet=${encodeURIComponent(tab.name)}`);
      const j = await r.json();
      if(j.success) setEntries(j.data); else showToast(j.error||"Failed","err");
    } catch { showToast("Network error","err"); }
    setLoading(false);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const r = await fetch("/api/submit", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ sheetName: tab.name, data: form })
      });
      const j = await r.json();
      if(j.success) {
        showToast(`Saved to "${tab.displayName||tab.name}"!`);
        setForm(emptyForm(tab)); setExpanded({0:true});
        topRef.current?.scrollIntoView({behavior:"smooth"});
      } else showToast(j.error||"Save failed","err");
    } catch { showToast("Network error","err"); }
    setSubmitting(false);
  };

  const toggle = i => setExpanded(p=>({...p,[i]:!p[i]}));
  const expandAll = () => setExpanded(tab.sections.reduce((a,_,i)=>({...a,[i]:true}),{}));

  const downloadExcel = async () => {
    showToast("Fetching data...");
    try {
      const r = await fetch(`/api/entries?sheet=${encodeURIComponent(tab.name)}`);
      const j = await r.json();
      if(!j.success||!j.data.length) { showToast("No data","err"); return; }
      const hdr = fields.map(f=>f.l);
      let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><style>td{mso-number-format:"\\@";font-family:Arial;font-size:10pt;border:1px solid #bbb;padding:4px 8px;}.h{background:#0f4c75;color:#fff;font-weight:bold;text-align:center;}</style></head><body><table>`;
      html += "<tr>" + hdr.map(h=>`<td class="h">${h}</td>`).join("") + "</tr>";
      j.data.forEach(entry => {
        html += "<tr>" + fields.map(f=>`<td>${(entry[f.k]||"").toString().replace(/&/g,"&amp;").replace(/</g,"&lt;")}</td>`).join("") + "</tr>";
      });
      html += "</table></body></html>";
      const blob = new Blob([html],{type:"application/vnd.ms-excel;charset=utf-8"});
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `MSIDC_${(tab.displayName||tab.name).replace(/\s/g,"_")}.xls`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast("Downloaded!");
    } catch { showToast("Download failed","err"); }
  };

  return (
    <>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'DM Sans',system-ui,sans-serif;background:#f4f6f9;color:#1a1a2e}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
        .fi:focus{border-color:#2980b9!important;box-shadow:0 0 0 3px rgba(41,128,185,.12)!important;outline:none}
        .btn:hover{filter:brightness(1.08);transform:translateY(-1px)}.btn:active{transform:translateY(0)}
        .stog:hover{background:#f8f9fa!important}
        .tabs::-webkit-scrollbar{height:0}
      `}</style>

      {toast&&<div style={{position:"fixed",top:20,right:20,zIndex:9999,background:toast.type==="err"?"#e74c3c":"#27ae60",color:"#fff",padding:"14px 28px",borderRadius:10,fontSize:14,fontWeight:600,boxShadow:"0 8px 30px rgba(0,0,0,.18)",animation:"slideDown .3s ease"}}>{toast.msg}</div>}

      <header ref={topRef} style={{background:"linear-gradient(135deg,#0f4c75,#1b262c)",padding:"24px 24px 0",color:"#fff",position:"sticky",top:0,zIndex:100,boxShadow:"0 4px 30px rgba(0,0,0,.15)"}}>
        <div style={{maxWidth:960,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div><h1 style={{fontSize:26,fontWeight:800,letterSpacing:"-.5px"}}>MSIDC</h1><p style={{fontSize:13,opacity:.7,marginTop:2}}>Data Entry Portal</p></div>
            <button className="btn" onClick={downloadExcel} style={{background:"#27ae60",border:"none",color:"#fff",padding:"9px 20px",borderRadius:8,fontSize:13,fontWeight:700,cursor:"pointer"}}>↓ Download Excel</button>
          </div>
          <div className="tabs" style={{display:"flex",gap:4,overflowX:"auto",paddingBottom:0}}>
            {TABS.map((t,i)=>(
              <button key={i} onClick={()=>switchTab(i)} className="btn" style={{background:activeTab===i?"rgba(255,255,255,.12)":"transparent",border:"none",color:activeTab===i?"#fff":"rgba(255,255,255,.55)",padding:"10px 14px",fontSize:12,fontWeight:600,cursor:"pointer",borderBottom:activeTab===i?"3px solid #3498db":"3px solid transparent",borderRadius:"8px 8px 0 0",whiteSpace:"nowrap",transition:"all .2s"}}>
                <span style={{marginRight:5}}>{t.icon}</span>{t.displayName||t.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div style={{maxWidth:960,margin:"0 auto",padding:"16px 16px 0"}}>
        <div style={{display:"flex",gap:6,marginBottom:16}}>
          <button className="btn" onClick={()=>{setView("form");setEntries([])}} style={{background:view==="form"?"#0f4c75":"#e0e0e0",color:view==="form"?"#fff":"#333",border:"none",padding:"8px 18px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>+ New Entry</button>
          <button className="btn" onClick={()=>{setView("table");fetchEntries()}} style={{background:view==="table"?"#0f4c75":"#e0e0e0",color:view==="table"?"#fff":"#333",border:"none",padding:"8px 18px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>View All</button>
          <div style={{flex:1}}/>
          <button onClick={expandAll} style={{background:"transparent",border:"1px solid #bbb",color:"#666",padding:"6px 14px",borderRadius:6,fontSize:11,fontWeight:600,cursor:"pointer"}}>Expand All</button>
        </div>
      </div>

      {view==="form"&&(
        <main style={{maxWidth:960,margin:"0 auto",padding:"0 16px"}}>
          {tab.sections.map((sec,si)=>(
            <div key={si} style={{background:"#fff",borderRadius:14,marginBottom:12,boxShadow:"0 1px 5px rgba(0,0,0,.05)",overflow:"hidden",animation:"fadeUp .4s ease both",animationDelay:`${si*.04}s`}}>
              <button className="stog" onClick={()=>toggle(si)} style={{width:"100%",background:"#fafbfc",border:"none",borderLeft:`5px solid ${sec.color}`,padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{width:10,height:10,borderRadius:"50%",background:sec.color,display:"inline-block"}}/>
                  <span style={{fontSize:14,fontWeight:700,color:"#1a1a2e"}}>{sec.title}</span>
                  <span style={{fontSize:11,color:"#aaa"}}>{sec.fields.length} fields</span>
                </div>
                <span style={{fontSize:10,color:"#aaa",transform:expanded[si]?"rotate(180deg)":"rotate(0)",transition:"transform .25s"}}>▼</span>
              </button>
              {expanded[si]&&(
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14,padding:"16px 20px 20px",animation:"fadeUp .25s ease both"}}>
                  {sec.fields.map(f=>(
                    <div key={f.k}>
                      <label style={{display:"flex",alignItems:"center",gap:5,fontSize:11,fontWeight:600,color:"#444",marginBottom:5}}>
                        <span style={{fontSize:9,color:"#999",background:"#f0f0f0",padding:"1px 5px",borderRadius:3,fontWeight:700}}>{f.n}</span>{f.l}
                      </label>
                      <input type="text" className="fi" value={form[f.k]||""} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} placeholder={`Enter ${f.l}`}
                        style={{width:"100%",border:"1.5px solid #e0e0e0",borderRadius:8,padding:"9px 12px",fontSize:14,fontFamily:"inherit",transition:"border-color .2s,box-shadow .2s",background:"#fff",color:"#1a1a2e"}}/>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{padding:"20px 0 48px",display:"flex",justifyContent:"center"}}>
            <button className="btn" onClick={handleSubmit} disabled={submitting}
              style={{background:submitting?"#95a5a6":"linear-gradient(135deg,#27ae60,#2ecc71)",border:"none",color:"#fff",padding:"14px 48px",borderRadius:12,fontSize:16,fontWeight:700,cursor:submitting?"wait":"pointer",boxShadow:"0 6px 24px rgba(39,174,96,.25)"}}>
              {submitting?"Saving...":"Submit Entry"}
            </button>
          </div>
        </main>
      )}

      {view==="table"&&(
        <main style={{maxWidth:960,margin:"0 auto",padding:"0 16px 48px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <h2 style={{fontSize:18,fontWeight:700}}>{tab.displayName||tab.name} — All Entries</h2>
            <button className="btn" onClick={fetchEntries} style={{background:"#0f4c75",border:"none",color:"#fff",padding:"8px 16px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>↻ Refresh</button>
          </div>
          {loading?<div style={{textAlign:"center",padding:60,color:"#888"}}>Loading...</div>:
           entries.length===0?<div style={{textAlign:"center",padding:60,background:"#fff",borderRadius:16,boxShadow:"0 1px 5px rgba(0,0,0,.05)"}}><p style={{fontSize:48}}>📋</p><p style={{fontSize:18,fontWeight:700,color:"#333",marginTop:8}}>No entries yet</p></div>:
           <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {entries.map((entry,idx)=>{
              const firstKey = fields[0]?.k; const nameKey = fields.find(f=>f.l.toLowerCase().includes("name"))?.k;
              return (
                <div key={idx} style={{background:"#fff",borderRadius:12,padding:"14px 20px",boxShadow:"0 1px 5px rgba(0,0,0,.05)",animation:"fadeUp .3s ease both",animationDelay:`${idx*.02}s`}}>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"4px 20px",fontSize:13,color:"#555"}}>
                    {fields.slice(0,8).filter(f=>entry[f.k]).map(f=>(
                      <span key={f.k}><strong style={{color:"#333"}}>{f.l}:</strong> {entry[f.k]}</span>
                    ))}
                    {fields.filter(f=>entry[f.k]).length > 8 && <span style={{color:"#aaa"}}>+{fields.filter(f=>entry[f.k]).length-8} more fields</span>}
                  </div>
                </div>
              );
            })}
           </div>}
        </main>
      )}

      <footer style={{textAlign:"center",padding:24,fontSize:12,color:"#aaa"}}>MSIDC Data Entry Portal — Data saves directly to Google Sheets</footer>
    </>
  );
}
