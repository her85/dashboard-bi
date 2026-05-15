import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import router from './router';

// Componentes PrimeVue
import ToastService from 'primevue/toastservice';
import Tooltip from 'primevue/tooltip';
import Avatar from 'primevue/avatar';
import Badge from 'primevue/badge';
import Button from 'primevue/button';
import Card from 'primevue/card';
import Column from 'primevue/column';
import DataTable from 'primevue/datatable';
import Dialog from 'primevue/dialog';
import Divider from 'primevue/divider';
import Drawer from 'primevue/drawer';
import InputText from 'primevue/inputtext';
import Menu from 'primevue/menu';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import Tabs from 'primevue/tabs';
import Tag from 'primevue/tag';
import Toast from 'primevue/toast';
import DatePicker from 'primevue/datepicker';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Select from 'primevue/select';
import Chart from 'primevue/chart';
import ToggleButton from 'primevue/togglebutton';
import Toolbar from 'primevue/toolbar';

import App from '@/App.vue';
import { useLoadingStore } from '@/stores/loading';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './assets/styles/main.css';

const app = createApp(App);

const pinia = createPinia();
app.use(pinia);
app.use(router);
app.use(ToastService);
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.p-dark'
        }
    }
});

app.component('Avatar', Avatar);
app.component('Badge', Badge);
app.component('Button', Button);
app.component('Card', Card);
app.component('Column', Column);
app.component('DataTable', DataTable);
app.component('Dialog', Dialog);
app.component('Divider', Divider);
app.component('Drawer', Drawer);
app.component('InputText', InputText);
app.component('Menu', Menu);
app.component('Tab', Tab);
app.component('TabList', TabList);
app.component('Tabs', Tabs);
app.component('Tag', Tag);
app.component('Toast', Toast);
app.component('DatePicker', DatePicker);
app.component('IconField', IconField);
app.component('InputIcon', InputIcon);
app.component('Select', Select);
app.component('Chart', Chart);
app.component('ToggleButton', ToggleButton);
app.component('Toolbar', Toolbar);

app.directive('tooltip', Tooltip);

// Inicializa el estado de carga y hooks del router para mostrar/ocultar loader
const loadingStore = useLoadingStore();
// Mostrar loader durante la primera navegación
loadingStore.show();

router.beforeEach(() => {
    loadingStore.show();
    return true;
});

router.afterEach(() => {
    // `hide()` respeta `minVisibleMs` y retrasará el ocultado si es necesario
    loadingStore.hide();
});

router.isReady().then(() => loadingStore.hide());

app.mount('#app');