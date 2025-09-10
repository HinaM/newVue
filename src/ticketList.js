export const ticketList = [
  {id: 1, code: "9999", num: 9, title: "周年慶回饋", text: "適用全站9折（限用一次）", dl: "2030-12-31"},
  {id: 2, code: "8585", num: 85, title: "聯名紀念折扣", text: "指定購買課堂85折（限用一次）", dl: "2030-12-31"},
  {id: 3, code: "7777", num: 75, title: "課堂破百紀念", text: "指定購買課堂75折（限用一次）", dl: "2030-12-31"}
]
  
  export default function findByCode(code) {
    return ticket.find(x => x.code === code);
  }