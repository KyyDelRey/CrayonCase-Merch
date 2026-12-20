import { ref, watch } from 'vue';
import { g as useRoute } from './server.mjs';

const useMobileDrawer = (desktopBreakpoint = 768) => {
  const isOpen = ref(false);
  const isDesktop = ref(false);
  const triggerRef = ref(null);
  const panelRef = ref(null);
  const route = useRoute();
  const close = () => {
    isOpen.value = false;
  };
  watch(isOpen, async (open) => {
    return;
  });
  watch(() => route.fullPath, close);
  return { isOpen, isDesktop, triggerRef, panelRef, close };
};

export { useMobileDrawer as u };
//# sourceMappingURL=useMobileDrawer-DhFTciqN.mjs.map
