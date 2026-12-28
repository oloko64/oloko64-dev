<template>
  <LegalPage command="cat ~/apps/morsa/privacy.md">
    <h1>Morsa: privacy policy</h1>
    <p><a href="#pt" lang="pt-BR">Português</a></p>

    <section id="en">
      <h2>Privacy policy</h2>
      <p>Effective date: December 27, 2026</p>
      <p>
        This policy covers Morsa, an Android app that creates and extracts archives.
        Morsa is published by {{ COMPANY_NAME }} (oloko64).
      </p>

      <h3>Summary</h3>
      <p>
        Morsa does not collect, share or sell any data. It has no permission to use the internet,
        no account, no ads and no analytics. Everything happens on your device.
      </p>

      <h3>Files</h3>
      <ul>
        <li>Morsa only reads the files and folders that you choose or share with it.</li>
        <li>
          New archives and extracted files are saved on your device, in Download/Morsa or in the folder that you choose.
          If that folder belongs to a cloud storage app, that app handles the files under its own privacy policy.
        </li>
        <li>
          Some files cannot be read directly. Morsa then makes a temporary copy in its private storage.
          Leftover copies are deleted when Morsa is used again, or when you clear its cache or uninstall it.
        </li>
      </ul>

      <h3>Passwords</h3>
      <p>
        Morsa never saves the passwords of your archives. If you generate or copy a password, it goes to the clipboard
        of your device, where the keyboard and other apps may be able to read it.
      </p>

      <h3>Settings</h3>
      <p>
        Your settings are saved on the device: theme, colors, file picker, output folder, and the last format and
        options that you used. If the Android backup is on, Android may include them in the backup of your Google
        account or copy them to your new phone. You control this in the Android settings.
      </p>

      <h3>Permissions</h3>
      <table>
        <thead>
          <tr><th>Permission</th><th>Reason</th></tr>
        </thead>
        <tbody>
          <tr><td>Notifications</td><td>Show the progress and the result of a job</td></tr>
          <tr>
            <td>Foreground service and wake lock</td>
            <td>Finish a job that you started while you use other apps or the screen is off</td>
          </tr>
          <tr><td>Storage, only on Android 10</td><td>Save files to Download/Morsa</td></tr>
        </tbody>
      </table>

      <h3>Deleting your data</h3>
      <p>
        The developer has no data about you to delete. To remove the settings, clear the storage of Morsa or uninstall it.
        The archives and files that you created stay on your device until you delete them.
      </p>

      <h3>Children</h3>
      <p>Morsa collects no data from anyone, including children.</p>

      <h3>Changes</h3>
      <p>Changes to this policy are published on this page with a new effective date.</p>

      <h3>Contact</h3>
      <p>Send questions about privacy to <a :href="`mailto:${APPS_EMAIL}`">{{ APPS_EMAIL }}</a>.</p>
    </section>

    <section id="pt" lang="pt-BR">
      <h2>Política de privacidade</h2>
      <p>Em vigor desde 27 de dezembro de 2026</p>
      <p>
        Esta política se aplica ao Morsa, um aplicativo Android que cria e extrai arquivos compactados.
        O Morsa é publicado por {{ COMPANY_NAME }} (oloko64).
      </p>

      <h3>Resumo</h3>
      <p>
        O Morsa não coleta, não compartilha e não vende nenhum dado. Ele não tem permissão para usar a internet,
        não tem conta, anúncios nem ferramentas de análise. Tudo acontece no seu aparelho.
      </p>

      <h3>Arquivos</h3>
      <ul>
        <li>O Morsa só lê os arquivos e as pastas que você escolhe ou compartilha com ele.</li>
        <li>
          Os arquivos compactados e extraídos são salvos no seu aparelho, em Download/Morsa ou na pasta que você escolher.
          Se essa pasta for de um aplicativo de armazenamento em nuvem, esse aplicativo trata os arquivos conforme a
          política de privacidade dele.
        </li>
        <li>
          Alguns arquivos não podem ser lidos diretamente. Nesse caso, o Morsa faz uma cópia temporária no armazenamento
          privado dele. As cópias que sobrarem são apagadas quando o Morsa é usado de novo, ou quando você limpa o cache
          ou desinstala o aplicativo.
        </li>
      </ul>

      <h3>Senhas</h3>
      <p>
        O Morsa nunca salva as senhas dos seus arquivos. Se você gerar ou copiar uma senha, ela vai para a área de
        transferência do aparelho, onde o teclado e outros aplicativos podem conseguir lê-la.
      </p>

      <h3>Configurações</h3>
      <p>
        Suas configurações ficam salvas no aparelho: tema, cores, seletor de arquivos, pasta de destino e o último
        formato e as últimas opções que você usou. Se o backup do Android estiver ativado, o Android pode incluí-las no
        backup da sua conta Google ou copiá-las para o seu novo celular. Você controla isso nas configurações do Android.
      </p>

      <h3>Permissões</h3>
      <table>
        <thead>
          <tr><th>Permissão</th><th>Motivo</th></tr>
        </thead>
        <tbody>
          <tr><td>Notificações</td><td>Mostrar o progresso e o resultado de uma tarefa</td></tr>
          <tr>
            <td>Serviço em primeiro plano e wake lock</td>
            <td>
              Terminar uma tarefa que você iniciou enquanto você usa outros aplicativos ou a tela está desligada
            </td>
          </tr>
          <tr><td>Armazenamento, só no Android 10</td><td>Salvar arquivos em Download/Morsa</td></tr>
        </tbody>
      </table>

      <h3>Exclusão dos seus dados</h3>
      <p>
        O desenvolvedor não tem nenhum dado seu para apagar. Para remover as configurações, limpe o armazenamento do
        Morsa ou desinstale o aplicativo. Os arquivos que você criou ficam no aparelho até você apagá-los.
      </p>

      <h3>Crianças</h3>
      <p>O Morsa não coleta dados de ninguém, incluindo crianças.</p>

      <h3>Mudanças</h3>
      <p>As mudanças nesta política são publicadas nesta página com uma nova data de vigência.</p>

      <h3>Contato</h3>
      <p>Envie perguntas sobre privacidade para <a :href="`mailto:${APPS_EMAIL}`">{{ APPS_EMAIL }}</a>.</p>
    </section>
  </LegalPage>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Morsa: privacy policy',
  description: 'Privacy policy of Morsa, an Android app that creates and extracts archives on your device.'
})
</script>
