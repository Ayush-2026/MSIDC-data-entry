import { google } from "googleapis";

function checkConfig() {
  if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY)
    throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY not set. Add it to .env.local");
  if (!process.env.GOOGLE_SHEET_ID)
    throw new Error("GOOGLE_SHEET_ID not set. Add it to .env.local");
}

function getAuth() {
  checkConfig();
  let creds;
  try { creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY); }
  catch { throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY is not valid JSON"); }
  return new google.auth.GoogleAuth({ credentials: creds, scopes: ["https://www.googleapis.com/auth/spreadsheets"] });
}

export async function getSheets() {
  return google.sheets({ version: "v4", auth: getAuth() });
}

export const SHEET_ID = process.env.GOOGLE_SHEET_ID || "";

// Sheet configs: name → { dataStartRow, cols, fieldKeys[] }
export const SHEET_CONFIGS = {
  "Project Details": {
    dataStartRow: 5, cols: 70,
    fieldKeys: [
      "pd_sr_no","pd_project_code","pd_package","pd_region","pd_district","pd_passing_through",
      "pd_audit_group","pd_project_name","pd_abbr_name","pd_loa_date","pd_loa_amount",
      "pd_agreement_date","pd_appointed_date","pd_jv_memo_date","pd_lead_partner_name",
      "pd_lead_partner_pct","pd_jv_partner_name","pd_jv_partner_pct","pd_pan","pd_gst","pd_msme",
      "pd_sch_a","pd_sch_b","pd_sch_c","pd_sch_d","pd_sch_e","pd_sch_f","pd_sch_g","pd_sch_h",
      "pd_sch_i","pd_sch_j","pd_sch_k","pd_sch_l","pd_sch_m","pd_sch_n","pd_sch_o","pd_sch_p",
      "pd_sch_q","pd_sch_r","pd_sch_s","pd_sch_t","pd_pbg1_number","pd_pbg1_amount","pd_pbg1_valid",
      "pd_pbg1_bank","pd_pbg1_branch","pd_pbg2_number","pd_pbg2_amount","pd_pbg2_valid","pd_pbg2_bank",
      "pd_pbg2_branch","pd_ll_no","pd_ll_labours","pd_ll_valid","pd_car_policy","pd_car_date",
      "pd_car_amount","pd_car_premium","pd_car_premium_date","pd_car_expiry","pd_car_renewal",
      "pd_ec_policy","pd_ec_date","pd_ec_amount","pd_ec_premium","pd_ec_premium_date","pd_ec_expiry",
      "pd_ec_renewal","pd_dlp_stretch","pd_dlp_date"
    ]
  },
  "Project Team": {
    dataStartRow: 5, cols: 53,
    fieldKeys: [
      "pt_sr_no","pt_project_code","pt_package","pt_region","pt_district","pt_passing_through",
      "pt_dpr_name","pt_dpr_address","pt_dpr_contact_person","pt_dpr_aadhar","pt_dpr_contact",
      "pt_epc_name","pt_epc_address","pt_epc_contact_person","pt_epc_aadhar","pt_epc_contact",
      "pt_dc_name","pt_dc_address","pt_dc_contact_person","pt_dc_aadhar","pt_dc_contact",
      "pt_sc_name","pt_sc_address","pt_sc_contact_person","pt_sc_aadhar","pt_sc_contact",
      "pt_pc_expertise","pt_pc_name","pt_pc_address","pt_pc_aadhar","pt_pc_contact",
      "pt_ae_name","pt_ae_abbr","pt_ae_address","pt_ae_contact_person","pt_ae_aadhar","pt_ae_contact",
      "pt_itf_name","pt_itf_abbr","pt_itf_address","pt_itf_contact_person","pt_itf_aadhar","pt_itf_contact",
      "pt_usc_name","pt_usc_abbr","pt_usc_address","pt_usc_contact_person","pt_usc_aadhar","pt_usc_contact",
      "pt_se_name","pt_se_contact","pt_ee_name","pt_ee_contact"
    ]
  },
  "Documentation status": {
    dataStartRow: 6, cols: 35,
    fieldKeys: [
      "ds_sr_no","ds_project_code","ds_package","ds_region","ds_qap","ds_cl_marking","ds_topo_survey",
      "ds_benchmark","ds_ogl","ds_tree_survey","ds_utility_survey","ds_env_plan","ds_traffic_plan",
      "ds_storm_water","ds_junction_plan","ds_safety_plan","ds_source_approvals","ds_mix_designs",
      "ds_housekeeping","ds_road_pp","ds_drainage_pp","ds_mjb","ds_mnb","ds_box_culvert","ds_slab_culvert",
      "ds_hpc","ds_retaining","ds_toe","ds_rcc_drain","ds_work_plan","ds_drone","ds_scada","ds_mpr",
      "ds_contractor_upload","ds_itf_upload"
    ]
  },
  "Milestone Details": {
    dataStartRow: 3, cols: 11,
    fieldKeys: ["md_milestone","md_description","md_planned_progress","md_scheduled_date",
      "md_actual_physical","md_actual_financial","md_delayed","md_reason","md_catchup","md_final","md_remarks"]
  },
  "Other Cost": {
    dataStartRow: 5, cols: 11,
    fieldKeys: ["oc_epc_cost","oc_ae_pct","oc_ae_remarks","oc_itf_amount","oc_itf_pct",
      "oc_itf_remarks","oc_furniture_pct","oc_furniture_remarks","oc_utility_pct","oc_utility_remarks","oc_total"]
  },
  "Mobilization - Machinery - Othe": {
    dataStartRow: 5, cols: 8,
    fieldKeys: ["mm_sr_no","mm_project_code","mm_package","mm_region","mm_particulars","mm_rfp_nos","mm_actual_nos","mm_remark"]
  },
  "Mobilization Manpower": {
    dataStartRow: 6, cols: 13,
    fieldKeys: ["mp_sr_no","mp_project_code","mp_package","mp_region","mp_c_designation","mp_c_agreement",
      "mp_c_actual","mp_ae_designation","mp_ae_agreement","mp_ae_actual","mp_itf_designation","mp_itf_agreement","mp_itf_actual"]
  },
  "Incumbancy Details": {
    dataStartRow: 5, cols: 11,
    fieldKeys: ["id_sr_no","id_project_code","id_package","id_region","id_particulars",
      "id_org_name","id_person_name","id_designation","id_period_from","id_period_to","id_remark"]
  },
  "ITF Progress": {
    dataStartRow: 4, cols: 8,
    fieldKeys: ["itf_sr_no","itf_project_code","itf_package","itf_region","itf_field_tests","itf_lab_tests","itf_results_updates","itf_results_abstract"]
  },
  "Audit Details": {
    dataStartRow: 4, cols: 13,
    fieldKeys: ["ad_sr_no","ad_project_code","ad_package","ad_district","ad_region","ad_project_name",
      "ad_group_no","ad_audit_type","ad_audited_by","ad_audit_date","ad_non_compliances","ad_compliances","ad_closure_date"]
  },
  "Auditor Progress": {
    dataStartRow: 4, cols: 8,
    fieldKeys: ["ap_sr_no","ap_project_code","ap_package","ap_region","ap_audit_date","ap_submission_date","ap_compliance_mode","ap_closure"]
  }
};

function colLetter(n) {
  let s = "";
  while (n > 0) { n--; s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26); }
  return s;
}

export async function appendRow(sheetName, data) {
  const sheets = await getSheets();
  const config = SHEET_CONFIGS[sheetName];
  if (!config) throw new Error(`Unknown sheet: ${sheetName}`);
  const values = config.fieldKeys.map(k => data[k] || "");
  const endCol = colLetter(config.cols);
  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `'${sheetName}'!A${config.dataStartRow}:${endCol}`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [values] },
  });
  return response.data;
}

export async function getAllRows(sheetName) {
  const sheets = await getSheets();
  const config = SHEET_CONFIGS[sheetName];
  if (!config) throw new Error(`Unknown sheet: ${sheetName}`);
  const endCol = colLetter(config.cols);
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `'${sheetName}'!A${config.dataStartRow}:${endCol}500`,
  });
  const rows = response.data.values || [];
  return rows.filter(r => r.some(c => c && c.trim())).map((row, idx) => {
    const entry = {};
    config.fieldKeys.forEach((k, i) => { entry[k] = row[i] || ""; });
    entry._rowIndex = idx;
    return entry;
  });
}
