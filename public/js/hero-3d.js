(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  // Lazy init: observe canvas and only load three.js when visible
  const observer = new IntersectionObserver((entries, obs) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        initThree();
        obs.disconnect();
        break;
      }
    }
  }, { threshold: 0.1 });

  observer.observe(canvas);

  function initThree() {
    const THREE_MODULE = 'https://unpkg.com/three@0.152.0/build/three.module.js';
    import(THREE_MODULE).then((THREE) => {
      const { Scene, PerspectiveCamera, WebGLRenderer, Mesh, TorusGeometry, MeshStandardMaterial, AmbientLight, DirectionalLight } = THREE;

      const scene = new Scene();
      const camera = new PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
      camera.position.z = 4;

      const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
      function resize() {
        const dpr = Math.min(window.devicePixelRatio, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener('resize', resize);

      const geometry = new TorusGeometry(1, 0.35, 16, 60);
      const material = new MeshStandardMaterial({ color: 0x111827, metalness: 0.3, roughness: 0.4 });
      const torus = new Mesh(geometry, material);
      scene.add(torus);

      const ambient = new AmbientLight(0xffffff, 0.6);
      scene.add(ambient);
      const dir = new DirectionalLight(0xffffff, 0.6);
      dir.position.set(5, 5, 5);
      scene.add(dir);

      let targetRotation = 0;
      function onScroll() {
        const t = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        targetRotation = t * Math.PI * 0.4; // subtle
      }
      window.addEventListener('scroll', onScroll);

      function animate() {
        requestAnimationFrame(animate);
        torus.rotation.x += 0.006;
        torus.rotation.y += 0.008;
        torus.rotation.z += (targetRotation - torus.rotation.z) * 0.05;
        renderer.render(scene, camera);
      }
      animate();
    }).catch((err) => console.error('Failed to load three.js:', err));
  }
})();
(function () {
  const THREE_MODULE = 'https://unpkg.com/three@0.152.0/build/three.module.js';
  import(THREE_MODULE).then((THREE) => {
    const { Scene, PerspectiveCamera, WebGLRenderer, Mesh, TorusGeometry, MeshStandardMaterial, AmbientLight, DirectionalLight } = THREE;

    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 4;

    const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    const geometry = new TorusGeometry(1, 0.35, 16, 60);
    const material = new MeshStandardMaterial({ color: 0x111827, metalness: 0.3, roughness: 0.4 });
    const torus = new Mesh(geometry, material);
    scene.add(torus);

    const ambient = new AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dir = new DirectionalLight(0xffffff, 0.6);
    dir.position.set(5, 5, 5);
    scene.add(dir);

    let targetRotation = 0;
    function onScroll() {
      const t = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      targetRotation = t * Math.PI * 0.4; // subtle
    }
    window.addEventListener('scroll', onScroll);

    function animate() {
      requestAnimationFrame(animate);
      torus.rotation.x += 0.006;
      torus.rotation.y += 0.008;
      torus.rotation.z += (targetRotation - torus.rotation.z) * 0.05;
      renderer.render(scene, camera);
    }
    animate();
  }).catch((err) => console.error('Failed to load three.js:', err));
})();
