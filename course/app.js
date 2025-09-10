import { courseList, classList } from '../src/course.js';

new Vue({
  el: '#app',
  data: {
    courseList,
    classList,
    // 把類別篩選統一用這個
    selectClass: '',          // 預設空字串，不要用 null，和 <option value=""> 對齊
    filteredTeacher: '',
    searchQuery: ''
  },
  methods: {
    getBadgeClass(cls) {
      switch(cls) {
        case '程式設計': return 'bg-primary';
        case '藝術':   return 'bg-danger';
        case '語言':   return 'bg-success';
        case '人文':   return 'bg-warning';
        default:       return 'bg-secondary';
      }
    },
    // 點 badge 也只改 selectClass
    filterByClass(className) {
      this.selectClass = className || '';
    },
    
    truncate(text, length) {
      if (!text) return '';
      return text.length > length ? text.substring(0, length) + '...' : text;
    }
  },
  computed: {
    filteredCourses() {
      const q = this.searchQuery.trim().toLowerCase();

      return this.courseList.filter(c => {
        const matchClass   = !this.selectClass || c.class === this.selectClass;
        
        const matchSearch  = !q || c.title.toLowerCase().includes(q);
        return matchClass  && matchSearch;
      });
    },
    countAll() {
      return this.courseList.length;
    }
  }
});
