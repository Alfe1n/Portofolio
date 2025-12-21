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
      const { Scene, PerspectiveCamera, WebGLRenderer, Mesh, BoxGeometry, Group, MeshStandardMaterial, AmbientLight, DirectionalLight, Color } = THREE;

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

      // Create a group for the stacked blocks
      const group = new Group();
      scene.add(group);

      // Gradient colors matching the theme
      const colorStart = new Color('#39c5d3'); // Teal
      const colorMid = new Color('#b59f6f');   // Gold
      const colorEnd = new Color('#f28b3b');   // Orange
      
      // Generate stack of blocks
      const count = 24;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        // Shape profile: wider in middle, narrower at ends
        const s = 1 + Math.sin(t * Math.PI) * 0.8 + Math.cos(t * Math.PI * 4) * 0.1;
        
        const geo = new BoxGeometry(s, 0.1, s);
        
        // Calculate gradient color
        const color = new Color();
        if (t < 0.5) {
          color.copy(colorStart).lerp(colorMid, t * 2);
        } else {
          color.copy(colorMid).lerp(colorEnd, (t - 0.5) * 2);
        }

        const material = new MeshStandardMaterial({ color: color, metalness: 0.1, roughness: 0.5 });
        const mesh = new Mesh(geo, material);
        
        // Stack vertically centered
        mesh.position.y = (i - count / 2) * 0.15;
        // Twist rotation
        mesh.rotation.y = i * 0.2;
        
        group.add(mesh);
      }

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
        // Rotate the whole group slowly
        group.rotation.y += 0.005;
        // React to scroll
        group.rotation.x = (targetRotation * 0.5 - group.rotation.x) * 0.05;
        
        renderer.render(scene, camera);
      }
      animate();
    }).catch((err) => console.error('Failed to load three.js:', err));
  }
})();

