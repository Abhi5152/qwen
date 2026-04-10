import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

const canvas = document.getElementById('hero-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const group = new THREE.Group();
scene.add(group);
const geo = new THREE.IcosahedronGeometry(1.05, 1);
const mat = new THREE.MeshStandardMaterial({
  color: '#4dd9ff',
  emissive: '#0a5fff',
  emissiveIntensity: 0.35,
  metalness: 0.7,
  roughness: 0.2,
  wireframe: false
});
const brainCore = new THREE.Mesh(geo, mat);
group.add(brainCore);
const wire = new THREE.LineSegments(
  new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.3, 1)),
  new THREE.LineBasicMaterial({ color: '#80eaff', transparent: true, opacity: 0.3 })
);
group.add(wire);
scene.add(new THREE.AmbientLight('#9cd9ff', 0.7));
const keyLight = new THREE.PointLight('#3ca6ff', 1.5, 20);
keyLight.position.set(2, 2, 3);
scene.add(keyLight);

let mouseX = 0;
let mouseY = 0;
addEventListener('pointermove', (event) => {
  mouseX = (event.clientX / innerWidth) * 2 - 1;
  mouseY = (event.clientY / innerHeight) * 2 - 1;
  const cursor = document.getElementById('cursor');
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

const animate = () => {
  requestAnimationFrame(animate);
  group.rotation.y += 0.003;
  group.rotation.x += 0.001;
  group.rotation.y += mouseX * 0.008;
  group.rotation.x += -mouseY * 0.005;
  renderer.render(scene, camera);
};
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('.section h2, .timeline-item, .system-card, .portfolio-card, .team-card, .trust-grid article').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });
}

const counters = document.querySelectorAll('[data-count]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const max = Number(el.dataset.count);
    let value = 0;
    const step = Math.max(1, Math.floor(max / 30));
    const timer = setInterval(() => {
      value += step;
      if (value >= max) {
        value = max;
        clearInterval(timer);
      }
      el.textContent = value;
    }, 28);
    observer.unobserve(el);
  });
});
counters.forEach((counter) => observer.observe(counter));

const systemContent = {
  copilot: 'AI Business Copilot: Tech stack includes LLM orchestration, vector retrieval, policy engine, and analytics dashboards.',
  agents: 'Autonomous AI Agents: Multi-agent planning with tool execution, memory, and governance controls for safe automation.',
  data: 'Data Intelligence Systems: Streaming ETL, semantic indexing, and real-time observability for intelligence workflows.',
  predictive: 'Predictive Decision Engines: Time-series forecasting, optimization algorithms, and simulation modeling for action-ready insights.'
};

const modal = document.getElementById('system-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

document.querySelectorAll('.system-card').forEach((card) => {
  card.addEventListener('click', () => {
    const key = card.dataset.modal;
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalBody.textContent = systemContent[key];
    modal.showModal();
  });
});

document.getElementById('close-modal').addEventListener('click', () => modal.close());

const faq = {
  mission: 'ARASSS builds AI systems that think, adapt, and evolve for real-world enterprise outcomes.',
  products: 'Our products include AI Business Copilot, Autonomous AI Agents, Data Intelligence Systems, and Predictive Decision Engines.',
  services: 'We provide AI strategy, custom model engineering, deployment, and continuous optimization.'
};

const chatLog = document.getElementById('chat-log');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  const user = document.createElement('div');
  user.className = 'user-msg';
  user.textContent = text;
  chatLog.appendChild(user);

  const answer = document.createElement('div');
  answer.className = 'bot-msg';
  const lower = text.toLowerCase();
  if (lower.includes('product')) answer.textContent = faq.products;
  else if (lower.includes('service')) answer.textContent = faq.services;
  else answer.textContent = faq.mission;
  chatLog.appendChild(answer);
  chatLog.scrollTop = chatLog.scrollHeight;
  chatInput.value = '';
});
