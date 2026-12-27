# Публикация grg-workspace.ru

Пуш в `main` запускает [Deploy portfolio](https://github.com/pandora2092/grg-workspace/actions/workflows/deploy.yml).
GitHub Actions собирает проект через `npm ci` и `npm run build`, добавляет в HTML метку коммита и публикует статику в ветке `site-build`. Эту ветку не редактируют вручную. Для повторной публикации выберите Run workflow → main.

VPS читает публичный репозиторий по HTTPS раз в минуту. Для закрытого репозитория понадобится настроить чтение с авторизацией. Служба принимает только сборку текущего коммита main, проверяет файлы через HTTPS и атомарно заменяет index.html. При несовпадении HTML она возвращает предыдущую страницу и блокирует повторную установку этой же сборки. Старые файлы с хешами сохраняются для открытых вкладок и отката. Следите за свободным местом на диске.

## Диагностика на VPS

```sh
systemctl list-timers grg-deploy.timer
journalctl -u grg-deploy.service -n 40
curl -fsS https://grg-workspace.ru/ | grep 'name="build"'
```

Служба работает под пользователем grg-deploy без интерактивного входа. Установленные копии скрипта и unit-файлов принадлежат root. Изменения в каталоге deploy устанавливаются отдельно администратором в /usr/local/libexec/grg-deploy и /etc/systemd/system/grg-deploy.{service,timer}. После изменения unit-файлов выполните `systemctl daemon-reload`.

## Ручной откат

При ошибке в содержимом сайта отмените проблемный коммит через git revert и отправьте изменение в main. Чтобы временно вернуть предыдущую страницу до исправления, выполните от администратора после завершения текущего запуска службы:

```sh
systemctl stop grg-deploy.timer
cd /opt/grg-workspace/dist
install -m 644 /var/lib/grg-deploy/previous.html .restore && mv -fT .restore index.html
```

После исправления включите проверку командой `systemctl start grg-deploy.timer`.
