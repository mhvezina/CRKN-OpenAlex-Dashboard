/*
 * Dashboard settings
 * ------------------
 * Edit this file to point the dashboard at your own group of institutions.
 * Everything here is sent to the browser, so anyone visiting the page can read it.
 */
window.DASHBOARD_CONFIG = {
  // Shown in the browser tab and the page header
  title: "ETS Publication Dashboard",

  // Short name for the group, used in headings such as "SEC Collaboration Heatmap"
  groupName: "ETS",

  // Label for the option that combines every institution below
  allInstitutionsLabel: "Groupe de qqs Institutions",

  // Sent to OpenAlex with each request so they can contact you about heavy usage.
  // Use an address you are comfortable sharing with OpenAlex.
  contactEmail: "marie-helene.vezina@etsmtl.ca",

  // Optional OpenAlex API key (https://openalex.org/settings/api).
  // Without one, OpenAlex allows roughly 1,000 requests per day per IP address.
  // Anything put here is visible to every visitor; a server-side proxy is safer.
  openAlexApiKey: "",

  // Optional Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX". Leave empty to disable.
  googleAnalyticsId: "",

  // Earliest year offered in the year filters
  minYear: 2016,

  // Optional image shown at the top of the UN SDGs tab, e.g. "images/un_sdgs.png".
  // Leave empty to hide it. Check the UN's usage guidelines before using their SDG graphics.
  sdgImage: "",

  // Institutions to include. Find OpenAlex IDs at https://openalex.org (search an institution;
  // the ID starts with "I"). Colors are used for the institution badge and benchmark chart.
  institutions: [
/*    { name: "Acadia University", id: "I92688161", color: "#B30838" },
    { name: "Algoma University", id: "I86519414", color: "#006A53" },
    { name: "Athabasca University", id: "I86897205", color: "#006B3F" },
    { name: "Bishop's University", id: "I113281461", color: "#4B2E83" },
    { name: "Brandon University", id: "I48890080", color: "#8B2332" },
    { name: "Brock University", id: "I186803428", color: "#CC0000" },
    { name: "Cape Breton University", id: "I10213569", color: "#005DAA" },
    { name: "Capilano University", id: "I198014706", color: "#007F70" },
    { name: "Carleton University", id: "I67031392", color: "#C8102E" },*/
    { name: "Concordia University", id: "I60158472", color: "#912338" },
  /*  { name: "Concordia University of Edmonton", id: "I131564278", color: "#005A9C" },
    { name: "Dalhousie University", id: "I129902397", color: "#F15A22" },*/
    
    { name: "École de technologie supérieure", id: "I9736820", color: "#007D8A" },
    /*
    { name: "École nationale d'administration publique", id: "I31571312", color: "#005EB8" },*/
    { name: "École Polytechnique de Montréal", id: "I45683168", color: "#003DA5" },
   /* { name: "HEC Montréal", id: "I108192572", color: "#005EB8" },
    { name: "Institut national de la recherche scientifique", id: "I39481719", color: "#007F70" },
    { name: "Kwantlen Polytechnic University", id: "I30108710", color: "#006F53" },
    { name: "Lakehead University", id: "I72541430", color: "#005A9C" },
    { name: "Laurentian University", id: "I52353378", color: "#004B3F" },
    { name: "MacEwan University", id: "I924318406", color: "#7A003C" },
    { name: "McGill University", id: "I5023651", color: "#ED1B2F" },
    { name: "McMaster University", id: "I98251732", color: "#7A003C" },
    { name: "Memorial University of Newfoundland", id: "I130438778", color: "#C8102E" },
    { name: "Mount Allison University", id: "I163902620", color: "#7A263A" },
    { name: "Mount Royal University", id: "I870124129", color: "#003B5C" },
    { name: "Mount Saint Vincent University", id: "I179301192", color: "#007C8A" },
    { name: "National Research Council Canada", id: "I4210159778", color: "#005DAA" },
    { name: "Nipissing University", id: "I138900291", color: "#006E52" },
    { name: "NOSM University", id: "I7899908", color: "#007B83" },
    { name: "Nova Scotia College of Art and Design University", id: "I45280688", color: "#252525" }, // REVIEW
    { name: "OCAD University", id: "I74753095", color: "#222222" }, // REVIEW
    { name: "Ontario Tech University", id: "I39470171", color: "#003B71" },
    { name: "Queen's University", id: "I204722609", color: "#B90E31" },
    { name: "Royal Military College of Canada", id: "I51768193", color: "#7B2B2B" },
    { name: "Royal Roads University", id: "I65595360", color: "#005B8E" },
    { name: "Saint Mary's University", id: "I66890659", color: "#C8102E" },
    { name: "Simon Fraser University", id: "I18014758", color: "#CC0633" },
    { name: "St. Francis Xavier University", id: "I197191942", color: "#00529B" },
    { name: "Télé-université du Québec", id: "I200745827", color: "#005D83" }, // REVIEW
    { name: "The King's University", id: "I61614213", color: "#6A1B2B" },
    { name: "Thompson Rivers University", id: "I160262251", color: "#003E6B" },
    { name: "Toronto Metropolitan University", id: "I530967", color: "#004C9B" },
    { name: "Trent University", id: "I662221", color: "#007A53" },
    { name: "Trinity Western University", id: "I24370400", color: "#003A70" },
    { name: "Université de Hearst", id: "I306551341", color: "#007C8A" },
    { name: "Université de l'Ontario français", id: "I4387155242", color: "#005B8F" },
    { name: "Université de Moncton", id: "I154799132", color: "#004A80" },*/
    { name: "Université de Montréal", id: "I70931966", color: "#005B9F" },
    { name: "Université de Sherbrooke", id: "I135117807", color: "#005E8C" }
   /* { name: "Université du Québec", id: "I49663120", color: "#007A53" },
    { name: "Université du Québec à Chicoutimi", id: "I104914703", color: "#006E83" },
    { name: "Université du Québec à Montréal", id: "I159129438", color: "#007A53" },
    { name: "Université du Québec à Rimouski", id: "I182451676", color: "#005F9E" },
    { name: "Université du Québec à Trois-Rivières", id: "I63341726", color: "#005A8B" },
    { name: "Université du Québec en Abitibi-Témiscamingue", id: "I190270569", color: "#006C67" },
    { name: "Université du Québec en Outaouais", id: "I33217400", color: "#006A7C" },
    { name: "Université Laval", id: "I43406934", color: "#C8102E" },
    { name: "Université Sainte-Anne", id: "I107566223", color: "#005B7F" },
    { name: "University of Alberta", id: "I154425047", color: "#007C41" },
    { name: "University of British Columbia", id: "I141945490", color: "#002145" },
    { name: "University of Calgary", id: "I168635309", color: "#D6001C" },
    { name: "University of Guelph", id: "I79817857", color: "#C8102E" },
    { name: "University of Lethbridge", id: "I107949126", color: "#003A70" },
    { name: "University of Manitoba", id: "I46247651", color: "#7B2D26" },
    { name: "University of New Brunswick", id: "I106938459", color: "#C8102E" },
    { name: "University of Northern British Columbia", id: "I151934421", color: "#006A53" },
    { name: "University of Ottawa", id: "I153718931", color: "#8F001A" },
    { name: "University of Prince Edward Island", id: "I22188714", color: "#006C67" },
    { name: "University of Regina", id: "I194028371", color: "#00539B" },
    { name: "University of Saskatchewan", id: "I32625721", color: "#006747" },
    { name: "University of the Fraser Valley", id: "I170606269", color: "#007C59" },
    { name: "University of Toronto", id: "I185261750", color: "#002A5C" },
    { name: "University of Victoria", id: "I212119943", color: "#005493" },
    { name: "University of Waterloo", id: "I151746483", color: "#F2B900" },
    { name: "University of Windsor", id: "I74413500", color: "#005596" },
    { name: "University of Winnipeg", id: "I872945872", color: "#C41230" }, // REVIEW
    { name: "Vancouver Island University", id: "I28638086", color: "#005A8B" },
    { name: "Western University", id: "I125749732", color: "#4F2683" },
    { name: "Wilfrid Laurier University", id: "I75381157", color: "#6B1F3A" },
    { name: "York University", id: "I192455969", color: "#E31837" },
    { name: "Yukon University", id: "I170481763", color: "#0055A4" },*/
  ]
};
