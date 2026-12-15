// Interações da Newgate Tattoo. Todo o JavaScript fica neste arquivo externo.
document.addEventListener('DOMContentLoaded', () => {
  // Ano atualizado no rodapé.
  document.querySelectorAll('#currentYear').forEach((item) => {
    item.textContent = String(new Date().getFullYear());
  });

  // 1. Menu dropdown: abre, fecha ao clicar fora e responde à tecla Escape.
  const dropdown = document.querySelector('#moreDropdown');
  const dropdownToggle = document.querySelector('#dropdownToggle');
  const dropdownMenu = document.querySelector('#dropdownMenu');

  if (dropdown && dropdownToggle && dropdownMenu) {
    const closeDropdown = () => {
      dropdownMenu.classList.remove('is-open');
      dropdownToggle.setAttribute('aria-expanded', 'false');
    };
    dropdownToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdownMenu.classList.toggle('is-open');
      dropdownToggle.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) closeDropdown();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDropdown();
    });
  }

  // 2. Alterna o destaque dos projetos na página inicial usando uma classe CSS.
  const highlightButton = document.querySelector('.js-highlight-toggle');
  const featureGallery = document.querySelector('#featureGallery');
  if (highlightButton && featureGallery) {
    highlightButton.addEventListener('click', () => {
      const isHighlighted = featureGallery.classList.toggle('is-highlighted');
      highlightButton.setAttribute('aria-pressed', String(isHighlighted));
      highlightButton.textContent = isHighlighted ? 'Remover destaque' : 'Destacar trabalhos';
    });
  }

  // 3. Filtra a galeria de projetos por categoria.
  const filterButtons = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;
        filterButtons.forEach((item) => {
          const selected = item === button;
          item.classList.toggle('is-active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        galleryItems.forEach((item) => {
          item.hidden = category !== 'all' && item.dataset.category !== category;
        });
      });
    });
  }

  // 4. Formulário: valida campos, compara senhas e mostra retorno junto aos campos.
  const form = document.querySelector('#quoteForm');
  if (!form) return;

  const message = document.querySelector('#formMessage');
  const fieldError = (id) => document.querySelector(`#${id}Error`);
  const fieldsWithErrors = Array.from(form.querySelectorAll('.field-control'));

  const setFieldError = (field, errorText) => {
    const errorNode = fieldError(field.id);
    field.classList.toggle('is-invalid', Boolean(errorText));
    field.setAttribute('aria-invalid', String(Boolean(errorText)));
    if (errorNode) errorNode.textContent = errorText;
  };

  const customError = (field) => {
    const value = field.value.trim();
    if (field.required && !value) return 'Este campo é obrigatório.';
    if (field.id === 'nome' && value.length < 3) return 'Digite pelo menos 3 caracteres.';
    if (field.id === 'telefone') {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) return 'Informe DDD e número com 10 ou 11 dígitos.';
    }
    if (field.id === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Digite um e-mail válido.';
    if (field.id === 'descricao' && value.length < 20) return 'Conte sua ideia com pelo menos 20 caracteres.';
    if (field.id === 'senha' || field.id === 'confirmarSenha') {
      const password = form.elements.senha.value.trim();
      const confirmation = form.elements.confirmar_senha.value.trim();
      if ((password || confirmation) && password.length < 8) return 'A senha demonstrativa deve ter pelo menos 8 caracteres.';
      if ((password || confirmation) && password !== confirmation && field.id === 'confirmarSenha') return 'As senhas precisam ser iguais.';
    }
    if (!field.validity.valid) return field.validationMessage || 'Revise este campo.';
    return '';
  };

  fieldsWithErrors.forEach((field) => {
    field.addEventListener('input', () => setFieldError(field, customError(field)));
    field.addEventListener('change', () => setFieldError(field, customError(field)));
    field.addEventListener('invalid', () => setFieldError(field, customError(field)));
  });

  const artistRadios = form.querySelectorAll('input[name="artista"]');
  const artistError = fieldError('artista');
  artistRadios.forEach((radio) => radio.addEventListener('invalid', () => {
    if (artistError) artistError.textContent = 'Escolha um artista para continuar.';
  }));
  artistRadios.forEach((radio) => radio.addEventListener('change', () => {
    if (artistError) artistError.textContent = '';
    updateSummary();
  }));

  const periodRadios = form.querySelectorAll('input[name="periodo"]');
  const periodGroup = document.querySelector('#periodGroup');
  periodRadios.forEach((radio) => radio.addEventListener('invalid', () => {
    periodGroup?.classList.add('is-invalid');
    const errorNode = fieldError('periodo');
    if (errorNode) errorNode.textContent = 'Selecione um período de preferência.';
  }));
  periodRadios.forEach((radio) => radio.addEventListener('change', () => {
    periodGroup?.classList.remove('is-invalid');
    const periodError = fieldError('periodo');
    if (periodError) periodError.textContent = '';
    updateSummary();
  }));

  const consent = form.elements.ciencia_projeto;
  const consentLabel = consent?.closest('.checkbox-option');
  consent?.addEventListener('invalid', () => {
    consentLabel?.classList.add('is-invalid');
    const errorNode = fieldError('ciencia');
    if (errorNode) errorNode.textContent = 'Confirme que entendeu o caráter demonstrativo do formulário.';
  });
  consent?.addEventListener('change', () => {
    consentLabel?.classList.remove('is-invalid');
    const errorNode = fieldError('ciencia');
    if (errorNode) errorNode.textContent = '';
  });

  // Atualiza o resumo do pedido conforme a pessoa preenche os campos.
  const summaryTargets = {
    nome: '#summaryName',
    telefone: '#summaryPhone',
    descricao: '#summaryDescription',
    data_preferida: '#summaryDate'
  };
  const summaryText = (selector, value, fallback) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value || fallback;
  };
  function updateSummary() {
    Object.entries(summaryTargets).forEach(([fieldName, selector]) => {
      const field = form.elements[fieldName];
      if (field) summaryText(selector, field.value.trim(), fieldName === 'data_preferida' ? 'Não informada' : 'Aguardando preenchimento');
    });
    const artist = form.querySelector('input[name="artista"]:checked');
    const period = form.querySelector('input[name="periodo"]:checked');
    summaryText('#summaryArtist', artist?.value, 'Aguardando escolha');
    summaryText('#summaryPeriod', period?.value, 'Aguardando escolha');
  }
  fieldsWithErrors.forEach((field) => field.addEventListener('input', updateSummary));
  fieldsWithErrors.forEach((field) => field.addEventListener('change', updateSummary));
  updateSummary();

  // Limita referências a cinco imagens e informa a seleção na tela.
  const referenceInput = document.querySelector('#referencias');
  const fileCount = document.querySelector('#fileCount');
  referenceInput?.addEventListener('change', () => {
    const selectedFiles = Array.from(referenceInput.files || []);
    if (selectedFiles.length > 5) {
      window.alert('Selecione no máximo cinco imagens de referência.');
      referenceInput.value = '';
      if (fileCount) fileCount.textContent = 'Nenhuma imagem selecionada.';
      return;
    }
    if (fileCount) fileCount.textContent = selectedFiles.length ? `${selectedFiles.length} imagem(ns) selecionada(s).` : 'Nenhuma imagem selecionada.';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.classList.add('was-validated');
    let firstInvalid = null;

    fieldsWithErrors.forEach((field) => {
      const error = customError(field);
      setFieldError(field, error);
      if (error && !firstInvalid) firstInvalid = field;
    });

    const artistSelected = form.querySelector('input[name="artista"]:checked');
    if (!artistSelected) {
      if (artistError) artistError.textContent = 'Escolha um artista para continuar.';
      if (!firstInvalid) firstInvalid = form.querySelector('input[name="artista"]');
    }

    const periodSelected = form.querySelector('input[name="periodo"]:checked');
    const periodError = fieldError('periodo');
    if (!periodSelected) {
      periodGroup?.classList.add('is-invalid');
      if (periodError) periodError.textContent = 'Selecione um período de preferência.';
      if (!firstInvalid) firstInvalid = form.querySelector('input[name="periodo"]');
    }

    if (!consent?.checked) {
      consentLabel?.classList.add('is-invalid');
      const consentError = fieldError('ciencia');
      if (consentError) consentError.textContent = 'Confirme que entendeu o caráter demonstrativo do formulário.';
      if (!firstInvalid) firstInvalid = consent;
    }

    if (firstInvalid) {
      if (message) {
        message.textContent = 'Revise os campos destacados antes de finalizar.';
        message.classList.add('is-error');
      }
      firstInvalid.focus();
      return;
    }

    if (message) {
      message.classList.remove('is-error');
      message.textContent = 'Orçamento revisado com sucesso! Esta demonstração não enviou nem armazenou seus dados.';
    }
  });

  // 5. Solicita confirmação antes de apagar os dados preenchidos.
  form.addEventListener('reset', (event) => {
    const hasData = fieldsWithErrors.some((field) => field.value.trim() !== '') ||
      Array.from(form.querySelectorAll('input[type="radio"]')).some((field) => field.checked) ||
      Boolean(consent?.checked);
    if (hasData && !window.confirm('Deseja realmente limpar todos os campos do formulário?')) {
      event.preventDefault();
      return;
    }
    window.setTimeout(() => {
      fieldsWithErrors.forEach((field) => setFieldError(field, ''));
      [ 'artista', 'periodo', 'ciencia' ].forEach((id) => {
        const node = fieldError(id);
        if (node) node.textContent = '';
      });
      periodGroup?.classList.remove('is-invalid');
      consentLabel?.classList.remove('is-invalid');
      form.classList.remove('was-validated');
      if (message) { message.textContent = ''; message.classList.remove('is-error'); }
      if (fileCount) fileCount.textContent = 'Nenhuma imagem selecionada.';
      updateSummary();
    }, 0);
  });

  // Pré-seleciona o artista quando a pessoa chega por um cartão da equipe.
  const artistFromLink = new URLSearchParams(window.location.search).get('artista');
  const artistValues = { monkey: 'Monkey D Luffy', pedro: 'Pedro Henrique', luiz: 'Luiz J. Eufrazio', tatu: "Tatu das Tattoo's", danilo: 'Danilo To de Boa' };
  if (artistFromLink && artistValues[artistFromLink]) {
    const radio = Array.from(artistRadios).find((item) => item.value === artistValues[artistFromLink]);
    if (radio) { radio.checked = true; updateSummary(); }
  }
});
