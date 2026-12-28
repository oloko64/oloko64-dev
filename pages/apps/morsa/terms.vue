<template>
  <LegalPage command="cat ~/apps/morsa/terms.md">
    <h1>Morsa: terms of service</h1>
    <p><a href="#pt" lang="pt-BR">Português</a></p>

    <section id="en">
      <h2>Terms of service</h2>
      <p>Effective date: December 27, 2026</p>
      <p>These terms cover Morsa, an Android app published by {{ COMPANY_NAME }} (oloko64).</p>

      <h3>What Morsa does</h3>
      <p>Morsa creates and extracts archives on your device. It needs no account and does not use the internet.</p>

      <h3>Purchases and refunds</h3>
      <p>
        If you buy Morsa on Google Play, Google processes the payment and the refund requests under the Google Play
        terms. You can also write to us if you have a problem with the purchase.
      </p>

      <h3>License</h3>
      <p>
        The source code of Morsa is available under the MIT License. The third-party components keep their own licenses,
        which you can read in the app under Settings, About.
      </p>

      <h3>Your files</h3>
      <p>
        You are responsible for the files that you use with Morsa and for having the right to use them. Keep a copy of
        important files. Morsa cannot recover the password of an archive.
      </p>

      <h3>Warranty and liability</h3>
      <p>
        Morsa is provided as is. To the extent that the law allows, we do not guarantee that it is free of errors and we
        are not liable for lost files or indirect damage. Nothing in these terms limits the rights that consumer
        protection law gives you.
      </p>

      <h3>Changes</h3>
      <p>Changes to these terms are published on this page with a new effective date.</p>

      <h3>Contact</h3>
      <p>Write to <a :href="`mailto:${APPS_EMAIL}`">{{ APPS_EMAIL }}</a>.</p>
    </section>

    <section id="pt" lang="pt-BR">
      <h2>Termos de serviço</h2>
      <p>Em vigor desde 27 de dezembro de 2026</p>
      <p>Estes termos se aplicam ao Morsa, um aplicativo Android publicado por {{ COMPANY_NAME }} (oloko64).</p>

      <h3>O que o Morsa faz</h3>
      <p>O Morsa cria e extrai arquivos compactados no seu aparelho. Ele não precisa de conta e não usa a internet.</p>

      <h3>Compras e reembolsos</h3>
      <p>
        Se você comprar o Morsa no Google Play, o Google processa o pagamento e os pedidos de reembolso conforme os
        termos do Google Play. Você também pode escrever para nós se tiver um problema com a compra.
      </p>

      <h3>Licença</h3>
      <p>
        O código-fonte do Morsa está disponível sob a licença MIT. Os componentes de terceiros mantêm as próprias
        licenças, que você pode ler no aplicativo em Configurações, Sobre.
      </p>

      <h3>Seus arquivos</h3>
      <p>
        Você é responsável pelos arquivos que usa com o Morsa e por ter o direito de usá-los. Guarde uma cópia dos
        arquivos importantes. O Morsa não consegue recuperar a senha de um arquivo compactado.
      </p>

      <h3>Garantia e responsabilidade</h3>
      <p>
        O Morsa é fornecido como está. Na medida permitida pela lei, não garantimos que ele esteja livre de erros e não
        nos responsabilizamos por arquivos perdidos ou danos indiretos. Nada nestes termos limita os direitos que a lei
        de defesa do consumidor garante a você.
      </p>

      <h3>Mudanças</h3>
      <p>As mudanças nestes termos são publicadas nesta página com uma nova data de vigência.</p>

      <h3>Contato</h3>
      <p>Escreva para <a :href="`mailto:${APPS_EMAIL}`">{{ APPS_EMAIL }}</a>.</p>
    </section>
  </LegalPage>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Morsa: terms of service',
  description: 'Terms of service of Morsa, an Android app that creates and extracts archives on your device.'
})
</script>
